const Trip = require('../models/travlr');

const tripsList = async (req, res) => {
    Trip
        .find({})
        .exec()
        .then(trips => {
            if (!trips) {
                return res.status(404).json({ message: 'No trips found' });
            }
            return res.status(200).json(trips);
        })
        .catch(err => res.status(500).send(err));
};

const tripsFind = async (req, res) => {
    Trip
        .find({ code: req.params.tripCode })
        .exec()
        .then(trips => {
            if (!trips) {
                return res.status(404).json({ message: 'Trip not found' });
            }
            return res.status(200).json(trips);
        })
        .catch(err => res.status(500).send(err));
};

module.exports = {
    tripsList,
    tripsFind
};
