export default class Book {
  constructor({ id = null, title = '', year_published = null, genre = '', author = null } = {}) {
  this.id = id;
  this.title = title;
  this.year_published = year_published;
  this.genre = genre;
  this.author = author;
  }
}