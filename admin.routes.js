const router=require('express').Router();const auth=require('../middleware/auth');const {requireAdmin}=require('../middleware/auth');const c=require('../controllers/admin.controller');
router.use(auth,requireAdmin);
router.get('/trips/:tripId/waitlist',c.waitlist);
router.get('/audit',c.audit);
module.exports=router;
