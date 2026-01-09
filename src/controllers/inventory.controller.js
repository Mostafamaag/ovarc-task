import fs from "fs";
import csv from "csv-parser";
import { Store, Book, Author, StoreBook } from "../models/relations.js";
import { csvRowSchema } from "../validators/csv.validator.js";

const REQUIRED_HEADERS = [
  "store_name",
  "store_address",
  "book_name",
  "pages",
  "author_name",
  "price",
  "logo",
];

export const uploadInventory = async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ message: "CSV file is required" });
  }

  const results = [];
  let headersChecked = false;

  try {
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("headers", (headers) => {
        const missing = REQUIRED_HEADERS.filter((h) => !headers.includes(h));
        if (missing.length > 0) {
          return res.status(400).json({
            message: "CSV headers are invalid",
            missingHeaders: missing,
          });
        }
        headersChecked = true;
      })
      .on("data", (row) => results.push(row))
      .on("end", async () => {
        if (!headersChecked) {
          return res
            .status(400)
            .json({ message: "CSV headers missing or invalid" });
        }

        for (const row of results) {
          const { error } = csvRowSchema.validate(row);
          if (error) {
            return res.status(400).json({
              message: `CSV invalid data`,
              details: error.details.map((d) => d.message),
            });
          }
          const {
            store_name,
            store_address,
            book_name,
            pages,
            author_name,
            price,
            logo,
          } = row;

          const [store] = await Store.findOrCreate({
            where: { name: store_name },
            defaults: { address: store_address, logo },
          });

          const [author] = await Author.findOrCreate({
            where: { name: author_name },
          });

          const [book] = await Book.findOrCreate({
            where: { name: book_name, author_id: author.id },
            defaults: { pages },
          });

          const [storeBook, created] = await StoreBook.findOrCreate({
            where: {
              store_id: store.id,
              book_id: book.id,
            },
            defaults: {
              price,
              copies: 1,
            },
          });

          if (!created) {
            storeBook.copies += 1;
            storeBook.sold_out = false;
            await storeBook.save();
          }
        }

        fs.unlinkSync(req.file.path);

        res.json({ message: "Inventory uploaded successfully" });
      });
  } catch (error) {
    next(error);
  }
};
