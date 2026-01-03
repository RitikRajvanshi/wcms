var express = require('express');
// const { exec } = require('child_process');
var router = express.Router();
var db = require('../dbconfig');

router.get('/getThemes', async(req, res)=>{
  try{
    const role ='admin'
    const query = `Select * from tbl_theme where role=$1`
   const results = await db.query(query, [role]);
   return res.status(200).json(results.rows);
  }
  catch(err){
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
})

router.post('/updateTheme', async(req, res)=>{
  try{
    const {theme_color, primary_color} = req.body;
    const query = `Update tbl_theme set theme_color=$1, primary_color=$2 where id=1`

    await db.query(query, [theme_color, primary_color]);
   return res.status(200).json(true);
  }
  catch(err){
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
})



module.exports = router;
