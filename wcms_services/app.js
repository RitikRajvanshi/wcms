var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
// var http = require('http'); // Import http module
// var socketIo = require('socket.io'); // Import Socket.IO


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var adminRouter = require('./routes/admin');
var fileupload = require('./routes/fileupload');
var menufiles = require('./routes/menufiles');

var app = express();
app.use(cors());

app.get('/health', (req,res)=>{
  try{
    console.log('health');
    res.status(200).json('Server is healthy and service is running....');

  }
  catch(err){
    console.error(err);
  }
})

// Set base directory for all static files
// const baseDir = path.join(__dirname, 'files');
// Serve static files from the "files" directory
app.use('/files', express.static(path.join(__dirname, 'files')));

//publicly availablity of files, to upload and view folder and its files
// app.use('/mainslider', express.static(path.join('files','mainslider')));
// app.use('/services', express.static(path.join(baseDir, 'services')));
// app.use('/testimonials', express.static(path.join(baseDir, 'testimonials')));
// app.use('/gallery', express.static(path.join(baseDir, 'gallery')));
// app.use('/news', express.static(path.join(baseDir, 'news')));
// app.use('/clientslider', express.static(path.join(baseDir, 'clientslider')));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
// app.use(bodyParser.json({ limit: '50mb' }));  // For JSON payloads
// app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));  // For URL-encoded data

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());
// / Set a timeout for requests (in milliseconds)
// app.use(express.static(path.join(__dirname, 'public')));

app.use('/shared', indexRouter);
app.use('/users', usersRouter);
app.use('/admin', adminRouter);
app.use('/files', fileupload);
app.use('/menufiles', menufiles);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  req.setTimeout(500000);
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// Create HTTP server and attach Socket.IO
// const server = http.createServer(app);
// const io = socketIo(server, {
//   cors: {
//     origin: "*", // Adjust this to specify your frontend's URL
//     methods: ["GET", "POST"],
//     allowedHeaders: ["Content-Type"],
//     credentials: true
//   }}
// ); 

// // const io = new Server(server);
//  const io = socketIo(server);
// // Initialize Socket.IO

// // Handle Socket.IO connections
// io.on('connection', (socket)=>{
//   console.log('A user connected');

//   // Handle disconnection
//   socket.on('disconnect', ()=>{
//     console.log('User disconnected');
//   })
// })


module.exports = app;
