const express = require('express')
const router = express.Router()

const {PostMethod,finDMethod,findBYID,FindByDelete,finUpdate}=require("../Controller/blog.controller")


router.get('/2', (req, res) => {
  res.send('11 router')
})

router.post('/p',PostMethod)

router.get('/f', finDMethod)

router.get('/:id', findBYID)
router.delete('/:id',FindByDelete)

router.put('/:id',finUpdate)
module.exports = router
