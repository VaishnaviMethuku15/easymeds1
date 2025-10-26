const express = require('express');
const Medicine = require('../models/Medicine');

const router = express.Router();

function toArrayLower(items) {
  if (!items) return [];
  return items.map((s) => String(s).trim().toLowerCase()).filter(Boolean);
}

function scoreMedicine(medicine, inputSymptomsLower) {
  const medSymptoms = medicine.symptoms.map((s) => s.toLowerCase());
  const overlap = medSymptoms.filter((s) => inputSymptomsLower.includes(s));
  // Jaccard-like score; prioritize overlap size
  const score = overlap.length * 2 - (medSymptoms.length - overlap.length);
  return { score, overlapCount: overlap.length };
}

router.post('/', async (req, res) => {
  try {
    const { symptoms, age, frequency } = req.body || {};
    const ageNum = Number(age);
    const freq = String(frequency || '').toLowerCase();
    const normalizedSymptoms = toArrayLower(Array.isArray(symptoms) ? symptoms : String(symptoms || '').split(','));

    if (!normalizedSymptoms.length || !Number.isFinite(ageNum) || !freq) {
      return res.status(400).json({
        error: 'Invalid input. Provide symptoms (array), age (number), and frequency (acute|recurrent|chronic).'
      });
    }

    // Fetch broadly; we'll compute suitability per medicine so we can show ALL options
    // that match symptoms while indicating if they suit the user's age/frequency.
    const candidates = await Medicine.find({}).lean();

    const scored = candidates
      .map((m) => {
        const suitability = {
          ageSuitable: Number(m.minAgeYears) <= ageNum && ageNum <= Number(m.maxAgeYears),
          frequencySuitable: Array.isArray(m.allowedFrequencies)
            ? m.allowedFrequencies.map((x) => String(x).toLowerCase()).includes(freq)
            : false
        };
        const scoring = scoreMedicine(m, normalizedSymptoms);
        
        // Strong prioritization: fully suitable medicines get much higher priority
        let priorityScore = scoring.score;
        if (suitability.ageSuitable && suitability.frequencySuitable) {
          priorityScore += 100; // Fully suitable - highest priority
        } else if (suitability.ageSuitable || suitability.frequencySuitable) {
          priorityScore += 50;  // Partially suitable - medium priority
        } else {
          priorityScore -= 50;  // Not suitable - lowest priority
        }
        
        return {
          medicine: m,
          score: priorityScore,
          overlapCount: scoring.overlapCount,
          suitability
        };
      })
      .filter((x) => x.overlapCount > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 15) // Show more results since we're prioritizing by suitability
      .map(({ medicine, score, overlapCount, suitability }) => ({
        name: medicine.name,
        dosage: medicine.dosage,
        notes: medicine.notes,
        contraindications: medicine.contraindications,
        matchedSymptoms: overlapCount,
        score,
        minAgeYears: medicine.minAgeYears,
        maxAgeYears: medicine.maxAgeYears,
        allowedFrequencies: medicine.allowedFrequencies,
        suitability
      }));

    return res.json({
      inputs: { symptoms: normalizedSymptoms, age: ageNum, frequency: freq },
      count: scored.length,
      suggestions: scored
    });
  } catch (err) {
    console.error('Suggest error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;




