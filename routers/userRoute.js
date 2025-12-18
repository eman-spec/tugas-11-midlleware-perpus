const express = require('express'); //untuk membuat router
const userController = require('../controllers/userController');
const auth = require('../midlleware/userAuth');
const router = express.Router();

router.get('/',userController.getAllbooks);
router.get('/:code', auth,userController.getBookByCode);

module.exports = router;