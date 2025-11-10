const weatherService = require('../services/weatherService');

exports.search  = async(req,res) => {
    try {
        const q = (req.query.q || '').trim();
        if(!q){
            return res.status(400).json({ error : 'City name is required' });
        }
        //using sercvice to get weather data
        const data= await weatherService.fetchByQuery(q);
        return res.json(data);
    } catch (err) {
        console.error('Error in searching', err);
        const status = (err && err.status) || 500;
        return res.status(status).json({error : err.message || 'Internal Server Error'});
    }
};
