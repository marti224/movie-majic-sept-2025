import express from 'express'
import handlebars from 'express-handlebars'
import routes from './routes.js';

const app = express();

//Setup Handlebars
app.engine('hbs', handlebars.engine({
  extname: 'hbs', 
}));

app.set('view engine', 'hbs');
app.set('views', 'src/views');

//Setup midlewares
app.use(express.static('src/public'));
app.use(express.urlencoded());

//Routes
app.use(routes);

//Start Server
app.listen(3000, () => console.log('Server is listening on http://localhost:3000...'));