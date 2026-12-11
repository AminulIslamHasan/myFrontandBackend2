const mongoose =require ('mongoose')

const Shm = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  author: {
    name: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    }
  },
  DateAdd: {
    type: Date,
    default: Date.now
  }
})

const shmMOdel = mongoose.model('DB', Shm)

module.exports = shmMOdel

// "_id": 1,
    // "title": "Understanding the Most Important React Context API",
    // "description": "In this blog, we will explore the React Context API, a powerful tool for managing state across your React applications.",
    // "image": "https://i.ibb.co.com/85LCv5q/blog-1.png",
    // "author": {
    //   "name": "Tracey Wilson",
    //   "image": "https://i.ibb.co.com/pR80611/author-1.png"
    // },
//     "date": "2024-09-01"
