// 1.	Insert a new movie into the movies collection.
db.movies.insertOne({"id": 6, "title": "Sherlock Holmes", "genre": "Mystery", "year":2009, "rating": 7.6})
// 2.	Retrieve all movies.
db.movies.find()
// 3.	Retrieve only Sci-Fi movies.
db.movies.find({"genre": "Sci-Fi"})
// 4.	Retrieve movies with rating >= 8.
db.movies.find({"rating": {$gte: 8}})
// 5.	Update the rating of the movie with id = 3 to 8.3.
db.movies.updateOne({"id": 3}, {$set: {"rating": 8.3}})
// 6.	Delete the movie with id = 4.
db.movies.deleteOne({"id": 4})
// 7.	Count the total number of movies.
db.movies.countDocuments({}) //counts all 
// 8.	Bonus: Sort movies by rating in descending order.
db.movies.find({}).sort({"rating": -1}) //1 for ascending order, -1 for descending order
