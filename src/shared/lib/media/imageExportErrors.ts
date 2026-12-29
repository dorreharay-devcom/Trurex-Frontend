export class PhotoLibraryAccessError extends Error {
  constructor() {
    super('Photo library access was not granted');
    this.name = 'PhotoLibraryAccessError';
  }
}
