// Define the Movie class
class Movie {
  // title, cast, description, rating
  constructor(title, cast, description, rating) {
    this.title = String(title);
    this.cast = Array(cast);
    this.description = String(description);
    this.rating = Number(rating);
  };
  // Method to update the rating of the movie
  updateRating(newRating) {
    this.rating = Number(newRating);
  };
  // Method to display the movie's information
  displayInfo() {
    document.getElementById("movie-info").innerHTML = "title: " + this.title + "<br>" + "cast: " + this.cast + "<br>" + "description: " + this.description + "<br>" + "rating: " + this.rating;
  };
};
// Test your implementation
let howlsMovingCastle = new Movie("Howls Moving Castle", ["Chieko Baishô", "Takuya Kimura", "Tatsuya Gashûin", "Akihiro Miwa"], "When an unconfident young woman is cursed with an old body by a spiteful witch, her only chance of breaking the spell lies with a self-indulgent yet insecure young wizard and his companions in his legged, walking castle.", 8.2);
console.log(howlsMovingCastle);

// Display the initial information of the movie
howlsMovingCastle.displayInfo();

// Update the rating of the movie
howlsMovingCastle.updateRating(8.5);

// Display the updated information of the movie
howlsMovingCastle.displayInfo();