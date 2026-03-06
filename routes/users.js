var express = require('express');
var router = express.Router();
let userSchema = require('../schemas/users');

// GET all users
// /api/v1/users
router.get('/', async function (req, res, next) {
  try {
    let data = await userSchema.find({ isDeleted: false }).populate('role');
    res.status(200).send(data);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// GET user by ID
// /api/v1/users/:id
router.get('/:id', async function (req, res, next) {
  try {
    let result = await userSchema.findOne({
      _id: req.params.id,
      isDeleted: false
    }).populate('role');
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({
        message: "ID NOT FOUND"
      });
    }
  } catch (error) {
    res.status(404).send({
      message: "ID NOT FOUND"
    });
  }
});

// CREATE new user
// /api/v1/users
router.post('/', async function (req, res, next) {
  try {
    let newObj = new userSchema({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      status: req.body.status,
      role: req.body.roleId,
      loginCount: req.body.loginCount
    });
    await newObj.save();
    res.status(201).send(newObj);
  } catch (error) {
    res.status(400).send({
      message: error.message
    });
  }
});

// UPDATE user
// /api/v1/users/:id
router.put('/:id', async function (req, res, next) {
  try {
    let result = await userSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('role');
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({
        message: "ID NOT FOUND"
      });
    }
  } catch (error) {
    res.status(400).send({
      message: error.message
    });
  }
});

// SOFT DELETE user
// /api/v1/users/:id
router.delete('/:id', async function (req, res, next) {
  try {
    let result = await userSchema.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({
        message: "ID NOT FOUND"
      });
    }
  } catch (error) {
    res.status(404).send({
      message: "ID NOT FOUND"
    });
  }
});

// ENABLE user - set status to true
// /api/v1/users/enable
router.post('/enable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    
    if (!email || !username) {
      return res.status(400).send({
        message: "Email and username are required"
      });
    }

    let user = await userSchema.findOne({
      email: email,
      username: username,
      isDeleted: false
    });

    if (user) {
      user.status = true;
      await user.save();
      res.status(200).send({
        message: "User enabled successfully",
        user: user
      });
    } else {
      res.status(404).send({
        message: "User not found or information is incorrect"
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// DISABLE user - set status to false
// /api/v1/users/disable
router.post('/disable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    
    if (!email || !username) {
      return res.status(400).send({
        message: "Email and username are required"
      });
    }

    let user = await userSchema.findOne({
      email: email,
      username: username,
      isDeleted: false
    });

    if (user) {
      user.status = false;
      await user.save();
      res.status(200).send({
        message: "User disabled successfully",
        user: user
      });
    } else {
      res.status(404).send({
        message: "User not found or information is incorrect"
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

module.exports = router;
