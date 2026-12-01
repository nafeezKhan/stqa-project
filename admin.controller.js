const pool=require('../db/pool');
exports.waitlist=async(req,res,next)=>{try{
 const r=await pool.query(`SELECT w.*, (SELECT count(*)+1 FROM waitlist_entries x WHERE x.trip_id=w.trip_id AND x.status='WAITING'
 AND (x.priority_rank<w.priority_rank OR (x.priority_rank=w.priority_rank AND x.joined_at<w.joined_at))) position
 FROM waitlist_entries w WHERE w.trip_id=$1 ORDER BY w.priority_rank,w.joined_at`,[req.params.tripId]);
 res.json(r.rows);
}catch(e){next(e)}};
exports.audit=async(req,res,next)=>{try{
 const r=await pool.query('SELECT * FROM allocation_audit_logs ORDER BY created_at DESC LIMIT 100');res.json(r.rows);
}catch(e){next(e)}};
