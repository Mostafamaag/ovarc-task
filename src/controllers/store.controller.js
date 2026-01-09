import PDFDocument from 'pdfkit';
import { Store, Book, Author, StoreBook } from '../models/relations.js';
import { sequelize } from '../config/sequelize.js';

export const downloadReport = async (req, res, next) => {
    try {

        if (!req.params.id) {
            return res.status(400).json({ message: 'Store id is required' });
        }

        const store = await Store.findByPk(req.params.id);
        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        const topPriciestBooks = await StoreBook.findAll({
            where: { store_id: store.id },
            include: [{ model: Book }],
            order: [['price', 'DESC']],
            limit: 5,
        });
        
        const topAuthors = await sequelize.query(
            `
            SELECT 
                a.id,
                a.name,
                COUNT(sb.book_id) AS available_books
            FROM author a
            JOIN book b ON b.author_id = a.id
            JOIN store_book sb ON sb.book_id = b.id
            WHERE sb.store_id = :storeId
            AND sb.sold_out = false
            GROUP BY a.id, a.name
            ORDER BY available_books DESC
            LIMIT 5;
            `,
            { replacements: { storeId: store.id }, type: sequelize.QueryTypes.SELECT }
        );

        const doc = new PDFDocument();
        const filename = `${store.name}-Report-${new Date().toISOString().split('T')[0]}.pdf`;

        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Content-Type', 'application/pdf');

        doc.pipe(res);

        doc.fontSize(20).text(store.name);
        doc.moveDown();

        doc.text('Top 5 Priciest Books');
        topPriciestBooks.forEach((b) =>
            doc.text(`${b.Book.name} - $${b.price}`)
        );

        doc.moveDown();
        doc.text('Top 5 Prolific Authors');
        topAuthors.forEach((a) => doc.text(a.name));

        doc.end();
    } catch (error) {
        next(error);
    }
};
