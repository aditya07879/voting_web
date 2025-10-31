const express = require('express');
const router = express.Router();
const Candidate = require('../models/candidate');
const User = require('../models/user');
const { jwtAuthMiddleware } = require('../jwt');


router.get('/', jwtAuthMiddleware, async (req, res) => {
  try {
    const candidates = await Candidate.find();
    const user = await User.findById(req.user.id);
    res.render('candidate', { candidates });

  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Unable to load candidates' });
  }
});


router.post('/vote/:candidateId', jwtAuthMiddleware, async (req, res) => {
  try {
    const candidateId = req.params.candidateId;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.render('error', { message: 'User not found' });

    if (user.isVoted) {
      return res.render('error', { message: 'You have already voted!' });
    }

    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.render('error', { message: 'Candidate not found' });
    }

   
    candidate.votes.push({ user: userId });
    candidate.voteCount += 1;
    await candidate.save();

  
    user.isVoted = true;
    await user.save();

    res.redirect('/candidate');
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Voting failed. Try again.' });
  }
});

module.exports = router;
