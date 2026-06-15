const express = require('express');

const {
  createActor,
  updateActor,
  deleteActor
} = require('./db');

const app = express();

app.use(express.json());


// INSERTAR ACTOR
app.post('/actors', async (req, res) => {

  try {

    const { name, birthdate, nationality } = req.body;

    const actor = await createActor(
      name,
      birthdate,
      nationality
    );

    res.status(201).json(actor);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: 'Error al insertar actor'
    });

  }

});


// ACTUALIZAR ACTOR
app.put('/actors/:id', async (req, res) => {

  try {

    const { id } = req.params;
    const { birthdate } = req.body;

    const actor = await updateActor(
      id,
      birthdate
    );

    res.json(actor);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: 'Error al actualizar actor'
    });

  }

});


// ELIMINAR ACTOR
app.delete('/actors/:id', async (req, res) => {

  try {

    const { id } = req.params;

    const actor = await deleteActor(id);

    res.json(actor);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: 'Error al eliminar actor'
    });

  }

});


app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});