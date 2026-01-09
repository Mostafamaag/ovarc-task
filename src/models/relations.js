
import { Store } from './store.js';
import { Book } from './book.js';
import { Author } from './author.js';
import { StoreBook } from './store-book.js';

// Author ↔ Book
Author.hasMany(Book, { foreignKey: 'author_id'  ,as: 'books'});
Book.belongsTo(Author, { foreignKey: 'author_id' });

// Store ↔ Book (Many-to-Many)
Store.belongsToMany(Book, {
  through: StoreBook,
  foreignKey: 'store_id',
});
Book.belongsToMany(Store, {
  through: StoreBook,
  foreignKey: 'book_id',
});

// Optional: direct access to join table
Store.hasMany(StoreBook, { foreignKey: 'store_id' });
Book.hasMany(StoreBook, { foreignKey: 'book_id' });

StoreBook.belongsTo(Store, { foreignKey: 'store_id' });
StoreBook.belongsTo(Book, { foreignKey: 'book_id' });


export { Store, Book, Author, StoreBook };
