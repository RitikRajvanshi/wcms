var express = require('express');
var router = express.Router();
var db = require('../dbconfig');
const moment = require('moment');
// const { io } = require('../app');
const { getIo } = require('../socket'); // Import the `getIo` function



router.post('/login', async (req, res) => {
    const { username, userpwd } = req.body
    console.log(req.body, "id");
    try {
        const result = await db.query('SELECT * FROM tbl_adminuser WHERE username = $1 and userpwd=$2', [username, userpwd]);
        console.log(result.rows, "result");
        if (result.rows.length > 0) {
            res.status(200).json(
                { success: true, data: result.rows[0] }
            );
        }
        else {
            res.status(200).json({ success: false });
        }

    } catch (err) {
        // console.error(err);
        res.status(500).json({ error: 'An error occurred' });
    }
});

// router.post('/addmenu', async (req, res) => {
//     const { parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, isactive, panelid, shortcontent, restrictedmenu } = req.body;

//     const created_by = req.body.created_by??null;
//     // Determine the rank: max rank + 1 in the same level (either top-level or submenu)

//     const rankResult = `SELECT COALESCE(MAX(rank), 0) + 1 AS new_rank FROM tbl_menuitems WHERE parentmenuid = $1`;
//     const maxMenuid = `SELECT COALESCE(MAX(menuid))+1 as menuid from tbl_menuitems`;

//     // const queryforlastrank =`SELECT MAX(rank) AS max_value FROM tbl_menuitems`;
//     const addinitemmenu = ` INSERT INTO public.tbl_menuitems(parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, rank, isactive, created_by, panelid, shortcontent, restrictedmenu, link)
//         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14);`

//     try {
//         // const rankingValue = await db.query(queryforlastrank);
//         // const rank = (+rankingValue.rows[0].max_value) +1 ;
//         const rank = await db.query(rankResult, [parentmenuid]);
//         const previousmenuid = await db.query(maxMenuid);
//         console.log(previousmenuid.rows[0].menuid, "maxmenuid");

//         const newRank = rank.rows[0].new_rank;
//         const newlink = `/page/${previousmenuid.rows[0].menuid}`;
//         console.log(rank);
//         console.log(newlink);

//         const result = await db.query(addinitemmenu, [parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, newRank, isactive, created_by, panelid, shortcontent, restrictedmenu, newlink]);
//         res.status(200).json(true);


//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'An error occurred' });
//     }
// });

router.post('/addmenu', async (req, res) => {

    const { parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, isactive, panelid, shortcontent, restrictedmenu } = req.body;

    const created_by = req.body.created_by || null;
    // Determine the rank: max rank + 1 in the same level (either top-level or submenu)

    const rankResult = `SELECT COALESCE(MAX(rank), 0) + 1 AS new_rank FROM tbl_menuitems WHERE parentmenuid = $1`;

    const updateMenuLink = `UPDATE public.tbl_menuitems SET link = $1 WHERE menuid = $2;`;

    const addinitemmenu = ` INSERT INTO public.tbl_menuitems(parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, rank, isactive, created_by, panelid, shortcontent, restrictedmenu)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         RETURNING menuid;`

    try {
        // Start a transaction
        await db.query('BEGIN');

        const rank = await db.query(rankResult, [parentmenuid]);

        const newRank = rank.rows[0].new_rank;

        const result = await db.query(addinitemmenu, [parentmenuid, menuname, imageurl, contentdetails, showinfooter, showinnavigation, showinheader, newRank, isactive, created_by, panelid, shortcontent, restrictedmenu]);
        // Get the generated menuid
        const newMenuId = result.rows[0].menuid;

        // Construct the new link
        const newlink = `/page/${newMenuId}`;
        // Update the menu item with the new link
        await db.query(updateMenuLink, [newlink, newMenuId]);
        // Commit the transaction
        await db.query('COMMIT');

        res.status(200).json(true);

    } catch (err) {
        await db.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ error: 'An error occurred' });
    }
});

router.post('/updatemenu', async (req, res) => {
    console.log(req.body, "updatemenu");
    const { contentdetails, showinfooter, showinnavigation, showinheader, updated_by, shortcontent, menuid, menuname } = req.body;

    const updateinitemmenu = ` Update tbl_menuitems set contentdetails=$1, showinfooter =$2, showinnavigation =$3, showinheader=$4,
    updated_by=$5, shortcontent=$6, menuname=$7 where menuid=$8`;

    console.log(req.body, "id");

    try {
        const result = await db.query(updateinitemmenu, [contentdetails, showinfooter, showinnavigation, showinheader, updated_by || 0, shortcontent, menuname, menuid]);
        res.status(200).json(true);

    } catch (err) {
        res.status(500).json({ error: 'An error occurred' });
    }
});

router.post('/menutoggleactivation', async (req, res) => {
    console.log(req.body);

    const { isactive, menuid } = req.body;
    const updateinitemmenu = ` Update tbl_menuitems set isactive=$1 where menuid=$2`;

    try {
        const result = await db.query(updateinitemmenu, [isactive, menuid]);
        res.status(200).json(true);

    } catch (err) {
        res.status(500).json({ error: 'An error occurred' });
    }
});


router.post('/menudelete', async (req, res) => {
    const menuid = req.body.menuid;
    const deletemmenu = ` Delete from tbl_menuitems where menuid=$1`;
    // console.log(req.body, "id");

    try {
        const result = await db.query(deletemmenu, [menuid]);
        res.status(200).json(true);

    } catch (err) {
        res.status(500).json({ error: 'An error occurred' });
    }
});

router.post('/menumoveup', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    const menuid = req.body.menuid;
    // Get the current menu details (rank, parentmenuid)
    const currentMenuQuery = `SELECT menuid, parentmenuid, rank FROM tbl_menuitems WHERE menuid = $1`;
    const aboveMenuQuery = `SELECT menuid, rank FROM tbl_menuitems WHERE parentmenuid = $1 AND rank < $2 ORDER BY rank DESC LIMIT 1`;

    try {
        db.query('BEGIN');
        const currentMenuResult = await db.query(currentMenuQuery, [menuid]);
        const currentMenu = currentMenuResult.rows[0];
        if (!currentMenu) {
            throw new Error('Current menu not found');
        }

        // Get the menu item directly above in rank
        const aboveMenuResult = await db.query(aboveMenuQuery, [currentMenu.parentmenuid, currentMenu.rank]);
        const aboveMenu = aboveMenuResult.rows[0];

        if (!aboveMenu) {
            console.log('Already at the top, cannot move up');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        await db.query(`UPDATE tbl_menuitems SET rank = $1 WHERE menuid = $2`, [currentMenu.rank, aboveMenu.menuid]);
        await db.query(`UPDATE tbl_menuitems SET rank = $1 WHERE menuid = $2`, [aboveMenu.rank, currentMenu.menuid]);

        // Commit transaction
        await db.query('COMMIT');
        // emit and event 
        if(io){
            io.emit('menuUpdated', { action: 'moveUp', menuid: currentMenu.menuid })
        }
        else {
            console.error('Socket.IO is not initialized');
        }
        res.status(200).json(true);
    } catch (err) {
        db.query('ROLLBACK');
        res.status(500).json({ error: 'An error occurred' });
    }
});

router.post('/menumovedown', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    const menuid = req.body.menuid;
    // Get the current menu details (rank, parentmenuid)
    const currentMenuQuery = `SELECT menuid, parentmenuid, rank FROM tbl_menuitems WHERE menuid = $1`;
    const belowMenuQuery = `SELECT menuid, rank FROM tbl_menuitems WHERE parentmenuid = $1 AND rank > $2 ORDER BY rank ASC LIMIT 1`;

    try {
        db.query('BEGIN');
        const currentMenuResult = await db.query(currentMenuQuery, [menuid]);
        const currentMenu = currentMenuResult.rows[0];
        if (!currentMenu) {
            throw new Error('Current menu not found');
        }

        // Get the menu item directly above in rank
        const belowMenuResult = await db.query(belowMenuQuery, [currentMenu.parentmenuid, currentMenu.rank]);
        const belowMenu = belowMenuResult.rows[0];

        if (!belowMenu) {
            console.log('Already at the bottom, cannot move down');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        await db.query(`UPDATE tbl_menuitems SET rank = $1 WHERE menuid = $2`, [currentMenu.rank, belowMenu.menuid]);
        await db.query(`UPDATE tbl_menuitems SET rank = $1 WHERE menuid = $2`, [belowMenu.rank, currentMenu.menuid]);

        // Commit transaction
        await db.query('COMMIT');
        if (io) {
            io.emit('menuUpdated', { action: 'moveDown', menuid: currentMenu.menuid });
        } else {
            console.error('Socket.IO is not initialized');
        }
        res.status(200).json(true);
    } catch (err) {
        db.query('ROLLBACK');
        console.log(err);
        res.status(500).json({ error: 'An error occurred' });
    }
});

// Components
router.get('/getcomponents', async (req, res) => {
    const query = ` SELECT * FROM tbl_component`;
    try {
        const result = await db.query(query);
        res.status(200).json(result.rows);

    } catch (err) {
        console.log(err, "getcomponents");
        res.status(500).json({ error: 'An error occurred' });
    }
});


router.post('/addComponentDetails', async (req, res) => {
    console.log('Request Body Size:', JSON.stringify(req.body).length);  // Logs the size of the body
    console.log('Request Body:', req.body);  // Logs the request body

    const { title, description, image, dynamicFields } = req.body;
    const additional_info = JSON.stringify(dynamicFields);
    // console.log(additional_info, "additional_info")
    const component_id = req.body.component_id;
    const convertedComponent_id = parseInt(component_id, 10);

    const maxrankquery = `SELECT COALESCE(MAX(item_rank),0)+1 as item_rank from tbl_component_details where component_id=$1`;
    const insertQuery = ` Insert into tbl_component_details(component_id, item_rank, title, description, image, additional_info) values($1, $2, $3 , $4, $5, $6)`;

    try {
        db.query('BEGIN');
        const newranking = await db.query(maxrankquery, [convertedComponent_id]);
        const newrank = newranking.rows[0].item_rank;
        console.log(newrank, "newrank");
        const result = await db.query(insertQuery, [convertedComponent_id, newrank, title, description, image, additional_info]);
        db.query('COMMIT');

        res.status(200).json(true);

    } catch (err) {
        db.query('ROLLBACK');

        console.error('Database error:', err.stack);  // Log the error stack for more details
        res.status(500).json({ error: 'An error occurred', details: err.message });
    }
});


router.post('/updateComponentDetails', async (req, res) => {
    console.log(req.body, "req.body");
    const { title, description, image, dynamicFields, item_id } = req.body;
    const currentDate = moment().format();
    const additional_info = JSON.stringify(dynamicFields);
    const updationQuery = ` Update tbl_component_details set  title =$1, description = $2, image=$3, additional_info =$4, updation_date=$5 where item_id=$6`;

    try {
        db.query('BEGIN');
        const result = await db.query(updationQuery, [title, description, image, additional_info, currentDate, item_id]);
        db.query('COMMIT');
        res.status(200).json(true);
    } catch (err) {
        db.query('ROLLBACK');

        console.error('Database error:', err.stack);  // Log the error stack for more details
        res.status(500).json({ error: 'An error occurred', details: err.message });
    }
});


// component details toggle according to the component
router.post('/componenttoggleactivation', async (req, res) => {
    console.log(req.body);

    const { isactive, item_id } = req.body;
    const updateincomponent = ` Update tbl_component_details set isactive=$1 where item_id=$2`;

    try {
        const result = await db.query(updateincomponent, [isactive, item_id]);
        if (result.rowCount === 0) {
            return res.status(200).json({ error: 'Item not found or not updated' });
        }
        res.status(200).json(true);

    } catch (err) {
        res.status(500).json({ error: 'An error occurred' });
    }
});


// component toggle
router.post('/componentDatatoggleactivation', async (req, res) => {
    console.log(req.body);
    const currentDate = moment().format('YYYY-MM-DD');

    const { isactive, component_id } = req.body;
    const updateincomponent = ` Update tbl_component set isactive=$1 , updation_date=$2 where component_id=$3`;

    try {
        const result = await db.query(updateincomponent, [isactive,currentDate,  component_id]);
        if (result.rowCount === 0) {
            return res.status(200).json({ error: 'Item not found or not updated' });
        }
        res.status(200).json(true);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'An error occurred' });
    }
});

router.post('/compoentDetailsdeletion', async (req, res) => {
    const { item_id } = req.body;
    const deleteComponentdetailsquery = ` Delete from tbl_component_details where item_id=$1`;
    // console.log(req.body, "id");

    try {
        const result = await db.query(deleteComponentdetailsquery, [item_id]);
        res.status(200).json(true);

    } catch (err) {
        res.status(500).json({ error: 'An error occurred' });
    }
});

// For component Details

router.post('/moveupComponentdetails', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    console.log(req.body)
    const { item_id, component_id } = req.body;
    // Get the current Component details (rank, item_id)
    const currentComponentQuery = `SELECT item_id, item_rank FROM tbl_component_details WHERE item_id = $1 and component_id = $2`;

    // Query to get the component above the current one (with a smaller rank, hence "move up")
    const aboveComponentQuery = `SELECT item_id, item_rank FROM tbl_component_details WHERE item_rank < $1 and component_id = $2 ORDER BY item_rank DESC LIMIT 1`;

    try {
        db.query('BEGIN');
        // Fetch current component details (rank)
        const currentComponentResult = await db.query(currentComponentQuery, [item_id, component_id]);
        const currentComponent = currentComponentResult.rows[0];

        if (!currentComponent) {
            throw new Error('Current component not found');
        }

        // Get the menu item directly above in rank
        const aboveComponentResult = await db.query(aboveComponentQuery, [currentComponent.item_rank, component_id]);
        const aboveComponent = aboveComponentResult.rows[0];

        // If no component above exists, it's already at the top
        if (!aboveComponent) {
            console.log('Already at the top, cannot move up');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [currentComponent.item_rank, aboveComponent.item_id]);
        await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [aboveComponent.item_rank, currentComponent.item_id]);

        // Commit transaction
        await db.query('COMMIT');
        if(io){
            io.emit('updateComponentRanks', {
                component_id: component_id,
                item_id: item_id,
                newRank: aboveComponent.item_rank
            });
        }
        else {
            console.error('Socket.IO is not initialized');
        }

        res.status(200).json(true); // Successfully moved up
    } catch (err) {
        await db.query('ROLLBACK');

        res.status(500).json({ error: 'An error occurred' });
    }
});


router.post('/movedownComponentdetails', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    const { item_id, component_id } = req.body;
    // Get the current Component details (rank, item_id)
    const currentComponentQuery = `SELECT item_id, item_rank FROM tbl_component_details WHERE item_id = $1 and component_id = $2`;

    // Query to get the component below the current one (with a greater rank)
    const belowComponentQuery = `SELECT item_id, item_rank FROM tbl_component_details WHERE item_rank > $1 and component_id = $2 ORDER BY item_rank ASC  LIMIT 1`;

    try {
        db.query('BEGIN');
        // Fetch current component details (rank)
        const currentComponentResult = await db.query(currentComponentQuery, [item_id, component_id]);
        const currentComponent = currentComponentResult.rows[0];

        if (!currentComponent) {
            throw new Error('Current component not found');
        }

        // Get the component directly below in rank (i.e., with a greater rank)
        const belowComponentResult = await db.query(belowComponentQuery, [currentComponent.item_rank, component_id]);
        const belowComponent = belowComponentResult.rows[0];

        // If no component below exists, it's already at the bottom
        if (!belowComponent) {
            console.log('Already at the bottom, cannot move down');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [currentComponent.item_rank, belowComponent.item_id]);
        await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [belowComponent.item_rank, currentComponent.item_id]);

        // Commit transaction
        await db.query('COMMIT');
        if(io){
            io.emit('updateComponentRanks', {
                component_id: component_id,
                item_id: item_id,
                newRank: belowComponent.item_rank
            });
        }
        else {
            console.error('Socket.IO is not initialized');
        }
        
        res.status(200).json(true); // Successfully moved down
    } catch (err) {
        db.query('ROLLBACK');
        console.error('Error in moveupComponent:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
});

// For individual component

router.post('/moveupComponent', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    console.log(req.body)
    const {component_id } = req.body;
    // Get the current Component details (rank, item_id)
    const currentComponentQuery = `SELECT component_id,rank FROM tbl_component WHERE component_id = $1`;

    // Query to get the component above the current one (with a smaller rank, hence "move up")
    const aboveComponentQuery = `SELECT component_id,rank FROM tbl_component WHERE rank < $1 ORDER BY rank DESC LIMIT 1`;

    try {
        db.query('BEGIN');
        // Fetch current component details (rank)
        const currentComponentResult = await db.query(currentComponentQuery, [component_id]);
        const currentComponent = currentComponentResult.rows[0];

        if (!currentComponent) {
            throw new Error('Current component not found');
        }

        // Get the menu item directly above in rank
        const aboveComponentResult = await db.query(aboveComponentQuery, [currentComponent.rank]);
        const aboveComponent = aboveComponentResult.rows[0];

        // If no component above exists, it's already at the top
        if (!aboveComponent) {
            console.log('Already at the top, cannot move up');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        await db.query(`UPDATE tbl_component SET rank = $1 WHERE component_id = $2`, [currentComponent.rank, aboveComponent.component_id]);
        await db.query(`UPDATE tbl_component SET rank = $1 WHERE component_id = $2`, [aboveComponent.rank, currentComponent.component_id]);

        // Commit transaction
        await db.query('COMMIT');
        if(io){
            io.emit('updateComponentRanks', {
                component_id: component_id,
                newRank: aboveComponent.rank
            });
        }
        else {
            console.error('Socket.IO is not initialized');
        }

        res.status(200).json(true); // Successfully moved up
    } catch (err) {
        console.error(err);
        await db.query('ROLLBACK');
        res.status(500).json({ error: 'An error occurred', errorNAme:err });
    }
});


router.post('/movedownComponent', async (req, res) => {
    const io = getIo(); // Get the io instance when needed
    const { component_id } = req.body;
    // Get the current Component details (rank, item_id)
    const currentComponentQuery = `SELECT component_id, rank FROM tbl_component WHERE component_id = $1`;

    // Query to get the component below the current one (with a greater rank)
    const belowComponentQuery = `SELECT component_id, rank FROM tbl_component WHERE rank > $1 ORDER BY rank ASC  LIMIT 1`;

    try {
        db.query('BEGIN');
        // Fetch current component details (rank)
        const currentComponentResult = await db.query(currentComponentQuery, [component_id]);
        const currentComponent = currentComponentResult.rows[0];

        if (!currentComponent) {
            throw new Error('Current component not found');
        }

        // Get the component directly below in rank (i.e., with a greater rank)
        const belowComponentResult = await db.query(belowComponentQuery, [currentComponent.rank]);
        const belowComponent = belowComponentResult.rows[0];

        // If no component below exists, it's already at the bottom
        if (!belowComponent) {
            console.log('Already at the bottom, cannot move down');
            await db.query('COMMIT'); // Commit transaction even though no update is made
            return res.status(200).json(false); // Return false indicating no move was made
        }
        // Swap ranks
        // await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [currentComponent.item_rank, belowComponent.item_id]);
        // await db.query(`UPDATE tbl_component_details SET item_rank = $1 WHERE item_id = $2`, [belowComponent.item_rank, currentComponent.item_id]);

        await db.query(`UPDATE tbl_component SET rank = $1 WHERE component_id = $2`, [currentComponent.rank, belowComponent.component_id]);
        await db.query(`UPDATE tbl_component SET rank = $1 WHERE component_id = $2`, [belowComponent.rank, currentComponent.component_id]);

        // Commit transaction
        await db.query('COMMIT');
        if(io){
            io.emit('updateComponentRanks', {
                component_id: component_id,
                newRank: belowComponent.rank
            });
        }
        else {
            console.error('Socket.IO is not initialized');
        }
        
        res.status(200).json(true); // Successfully moved down
    } catch (err) {
        console.error(err, "menumovedown");
        db.query('ROLLBACK');
        res.status(500).json({ error: 'An error occurred' });
    }
});



module.exports = router;