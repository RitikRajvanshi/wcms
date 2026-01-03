var express = require('express');
var router = express.Router();
var db = require('../dbconfig');

/* GET users listing. */
router.get('/menu', async (req, res) => {
  try {
      const result = await db.query('SELECT * FROM tbl_menu order by id asc;');
      // //console.log(result.rows, "result");
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.get('/submenu/:menuId', async (req, res) => {
  const { menuId } = req.params;
  try {
      const result = await db.query('SELECT * FROM tbl_submenu WHERE menu_id = $1', [menuId]);
      // //console.log(result.rows);
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.post('/getmenudatabyid', async (req, res) => {
  const { id } = req.body
  // //console.log(req.body, "id");
  try {
      const result = await db.query('SELECT * FROM tbl_menu WHERE id = $1', [id]);
      // // //console.log(result.rows);
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.post('/getsubmenudatabyid', async (req, res) => {
  const { id } = req.body
  // // //console.log(req.body, "id");
  try {
      const result = await db.query('SELECT * FROM tbl_submenu WHERE id = $1', [id]);
      // // //console.log(result.rows);
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.get('/gethomepage', async (req, res) => {
  // //console.log(req.body, "id");
  try {
      const result = await db.query('SELECT * FROM tbl_homepage');
      // // //console.log(result.rows);
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

// Route to get menus and submenus
router.get('/recursivemenu', async (req, res) => {
  try {

      const result = await db.query(
        // `SELECT * FROM public.tbl_menuitems 
        //  WHERE isactive = true 
        //  ORDER BY rank ASC`
         `SELECT * FROM public.tbl_menuitems ORDER BY rank ASC`
    );
      const menuItems = result.rows;

      // Build the menu tree
      const menuTree = buildMenuTree(menuItems);
      //console.log(menuTree, "menuTree");
      res.status(200).json(menuTree);
  } catch (error) {
      res.status(500).json({ message: 'Server error' });
  }
});


function buildMenuTree(menuItems) {
  const menuMap = new Map();

  // Initialize all items with an empty sub-menu array
  menuItems.forEach(item => {
      if (!menuMap.has(item.menuid)) {
          menuMap.set(item.menuid, { ...item, subMenus: [] });
      }
  });

  const menuTree = [];

  // Assign items to their parent menus
  menuItems.forEach(item => {
      if (item.parentmenuid !== 0) {
          const parent = menuMap.get(item.parentmenuid);
          if (parent) {
              parent.subMenus.push(menuMap.get(item.menuid));
          }
      } else {
          menuTree.push(menuMap.get(item.menuid));
      }
  });
  //console.log(menuTree, "Menutree")

  return menuTree;
};

router.post('/getmenuitemsdatabyid', async (req, res,next) => {
  const { id } = req.body
  //console.log(req.body, "id");
  try {
      const result = await db.query('SELECT * FROM tbl_menuitems WHERE menuid = $1', [id]);
      // // //console.log(result.rows);
      res.json(result.rows);
  } catch (err) {
      // //console.error(err);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.get('/getComponentdata', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM tbl_component_details order by item_rank asc');
        // //console.log(result.rows);
        res.json(result.rows);
    } catch (err) {
        // //console.error(err);
        res.status(500).json({ error: 'An error occurred' });
    }
  });


module.exports = router;
