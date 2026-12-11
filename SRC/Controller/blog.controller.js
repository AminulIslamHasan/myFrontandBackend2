const mongoose = require('mongoose')


const shmMOdel = require('../Model/blog.model')


const PostMethod = async (req, res) => {
  // console.log(req.body);
  try {
    const addData = new shmMOdel(req.body)
    const DAtaSave = await addData.save()
    res.status(201).send({
      message: 'Post done Data',
      data: DAtaSave
    })
  } catch (error) {
    console.log('do not post required' + error)
    res.status(500).send({
      message: 'Post not done Data'
    })
  }
}

const finDMethod=async (req, res) => {
  try {
    // const id = req.params
    const finData = await shmMOdel.find()
    res.status(200).send({
      message: 'get done Data',
      data: finData
    })
  } catch (error) {
    console.log('errorr ' + error)
    res.status(500).send({
      message: 'get  not done Data'
    })
  }
}
const findBYID=async (req, res) => {
  const id = req.params.id
  try {
    const findId = await shmMOdel.findById(id)
    res.status(200).send({
      message: 'get id done Data',
      data: findId
    })
  } catch (error) {
    console.log('errorr ' + error)
    res.status(500).send({
      message: 'get id not done Data'
    })
  }
}
const FindByDelete = async (req, res) => {
  const id = req.params.id
  try {
    const findDelete = await shmMOdel.findByIdAndDelete(id)
    if (!findDelete) {
      return res.send({ masage: 'NOt found data' })
    }
    res.status(200).send({
      message: 'delete id done Data',
      data: findDelete
    })
  } catch (error) {
    console.log('errorr ' + error)
    res.status(500).send({
      message: 'delete id not done Data'
    })
  }
}
const finUpdate= async (req, res) => {
  const id = req.params.id
  try {
    const Upadte = await shmMOdel.findByIdAndUpdate({_id:id},{$set:{
      ...req.body
    }},{new:true})
    if (!Upadte) {
      return res.status(404).send({ masage: 'NOt Upadte found data' })
    }
    res.status(200).send({
      message: 'update id done Data',
      data: Upadte
    })
  } catch (error) {
    console.log('errorr ' + error)
    res.status(500).send({
      message: 'update id not done Data'
    })
  }
}
module.exports={
    PostMethod,
    finDMethod,
    findBYID,
    FindByDelete,
    finUpdate,
}