/** Page markup files are imported as text (see "loader" in angular.json). */
declare module '*.html' {
  const markup: string;
  export default markup;
}
