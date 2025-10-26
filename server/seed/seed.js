const mongoose = require('mongoose');
require('dotenv').config();

const { getMongoUri } = require('../lib/config');
const Medicine = require('../models/Medicine');

async function run() {
  const uri = getMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to', uri);

  const sample = [
    // Pain/fever
    {
      name: 'Paracetamol (Acetaminophen) Tablets',
      symptoms: ['fever', 'headache', 'body ache', 'sore throat'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: '500 mg every 6–8 hours (max 3,000 mg/day)',
      notes: 'Avoid combining with other acetaminophen products.',
      contraindications: ['severe liver disease']
    },
    {
      name: 'Paracetamol Pediatric Syrup',
      symptoms: ['fever', 'headache', 'body ache', 'teething pain'],
      minAgeYears: 0.5,
      maxAgeYears: 12,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: '10–15 mg/kg per dose every 6–8 hours (max 5 doses/day)',
      notes: 'Use weight-based dosing; check concentration on label.',
      contraindications: ['severe liver disease']
    },
    {
      name: 'Ibuprofen Tablets',
      symptoms: ['fever', 'inflammation', 'toothache', 'headache', 'muscle pain'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: '200–400 mg every 6–8 hours with food',
      notes: 'NSAID; take with food.',
      contraindications: ['peptic ulcer', 'severe kidney disease', 'late pregnancy']
    },
    {
      name: 'Ibuprofen Pediatric Suspension',
      symptoms: ['fever', 'toothache', 'ear pain'],
      minAgeYears: 0.5,
      maxAgeYears: 12,
      allowedFrequencies: ['acute'],
      dosage: '5–10 mg/kg per dose every 6–8 hours (max 40 mg/kg/day)',
      notes: 'Do not use in dehydration or persistent vomiting.',
      contraindications: ['peptic ulcer', 'severe kidney disease']
    },

    // Allergy
    {
      name: 'Loratadine Tablets',
      symptoms: ['sneezing', 'runny nose', 'itchy eyes', 'allergy'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '10 mg once daily',
      notes: 'Non-drowsy antihistamine.',
      contraindications: []
    },
    {
      name: 'Loratadine Syrup',
      symptoms: ['sneezing', 'runny nose', 'itchy eyes', 'allergy'],
      minAgeYears: 2,
      maxAgeYears: 12,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '5 mg once daily (6–12y), 2.5 mg once daily (2–5y)',
      notes: 'Use pediatric dosing by age.',
      contraindications: []
    },
    {
      name: 'Cetirizine Tablets',
      symptoms: ['allergy', 'hives', 'sneezing', 'itchy eyes'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '10 mg once daily',
      notes: 'May cause mild drowsiness.',
      contraindications: []
    },
    {
      name: 'Cetirizine Syrup',
      symptoms: ['allergy', 'hives', 'sneezing', 'itchy eyes'],
      minAgeYears: 2,
      maxAgeYears: 12,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '5 mg once daily (6–12y), 2.5 mg once daily (2–5y)',
      notes: 'Pediatric formulation.',
      contraindications: []
    },

    // Cough/cold
    {
      name: 'Dextromethorphan Syrup',
      symptoms: ['dry cough', 'cough'],
      minAgeYears: 6,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '10–20 mg every 4 hours or 30 mg every 6–8 hours',
      notes: 'Cough suppressant; avoid with MAOIs.',
      contraindications: ['MAO inhibitor use']
    },
    {
      name: 'Guaifenesin Syrup',
      symptoms: ['productive cough', 'chest congestion'],
      minAgeYears: 6,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '200–400 mg every 4 hours with water',
      notes: 'Expectorant; increase fluids.',
      contraindications: []
    },
    {
      name: 'Saline Nasal Spray',
      symptoms: ['nasal congestion', 'runny nose', 'dry nose'],
      minAgeYears: 0,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '1–2 sprays each nostril as needed',
      notes: 'Non-medicated; safe for all ages.',
      contraindications: []
    },

    // GI
    {
      name: 'ORS (Oral Rehydration Solution)',
      symptoms: ['diarrhea', 'vomiting', 'dehydration'],
      minAgeYears: 0,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: 'Frequent small sips after each loose stool or vomiting',
      notes: 'First-line for dehydration.',
      contraindications: []
    },
    {
      name: 'Zinc Sulfate',
      symptoms: ['diarrhea'],
      minAgeYears: 0.5,
      maxAgeYears: 12,
      allowedFrequencies: ['acute'],
      dosage: '10–20 mg daily for 10–14 days (age dependent)',
      notes: 'Adjunct in pediatric diarrhea as per local guidance.',
      contraindications: []
    },
    {
      name: 'Loperamide',
      symptoms: ['diarrhea'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '2 mg after each loose stool (max 8 mg/day OTC)',
      notes: 'Do not use in bloody diarrhea or high fever.',
      contraindications: ['children under 12', 'bloody diarrhea']
    },
    {
      name: 'Famotidine',
      symptoms: ['heartburn', 'acid reflux', 'indigestion'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: '10–20 mg once or twice daily',
      notes: 'H2 blocker; avoid long-term use without evaluation.',
      contraindications: []
    },
    {
      name: 'Antacid Chewable Tablets',
      symptoms: ['heartburn', 'indigestion'],
      minAgeYears: 6,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: 'As per label every 2–4 hours as needed',
      notes: 'Symptomatic relief only.',
      contraindications: []
    },

    // Skin
    {
      name: 'Hydrocortisone 1% Cream',
      symptoms: ['itching', 'rash', 'eczema', 'insect bite'],
      minAgeYears: 2,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: 'Apply thin layer 1–2x daily for up to 7 days',
      notes: 'External use only; avoid broken skin.',
      contraindications: []
    },
    {
      name: 'Clotrimazole 1% Cream',
      symptoms: ['fungal infection', 'athlete foot', 'ringworm'],
      minAgeYears: 2,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: 'Apply thin layer 2–3x daily for 2–4 weeks',
      notes: 'Continue 1–2 weeks after symptoms resolve.',
      contraindications: []
    },

    // Motion sickness
    {
      name: 'Meclizine',
      symptoms: ['motion sickness', 'vertigo', 'nausea'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent'],
      dosage: '25–50 mg 1 hour before travel',
      notes: 'May cause drowsiness.',
      contraindications: []
    },

    // Throat
    {
      name: 'Throat Lozenges (Menthol)',
      symptoms: ['sore throat', 'cough'],
      minAgeYears: 6,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '1 lozenge every 2 hours as needed',
      notes: 'Do not give lozenges to young children due to choking risk.',
      contraindications: ['children under 6']
    },

    // Eye / allergy relief
    {
      name: 'Artificial Tears',
      symptoms: ['dry eyes', 'itchy eyes'],
      minAgeYears: 0,
      maxAgeYears: 120,
      allowedFrequencies: ['acute', 'recurrent', 'chronic'],
      dosage: '1–2 drops in affected eye(s) as needed',
      notes: 'Lubricant only.',
      contraindications: []
    },

    // Others
    {
      name: 'Diphenhydramine',
      symptoms: ['allergy', 'hives', 'insomnia (short-term)'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '25–50 mg at night as needed',
      notes: 'Sedating antihistamine; avoid driving.',
      contraindications: ['glaucoma', 'prostate hypertrophy']
    },
    {
      name: 'Acetylsalicylic Acid (Aspirin)',
      symptoms: ['pain', 'fever'],
      minAgeYears: 16,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '325–650 mg every 4–6 hours',
      notes: 'Avoid in viral illness in children/teens (Reye’s syndrome).',
      contraindications: ['children under 16', 'ulcer disease']
    },
    {
      name: 'Bismuth Subsalicylate',
      symptoms: ['indigestion', 'nausea', 'diarrhea'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: 'As per label every 30–60 minutes (max per label)',
      notes: 'May darken stools and tongue.',
      contraindications: ['salicylate allergy']
    },
    {
      name: 'Pseudoephedrine (Restricted OTC)',
      symptoms: ['nasal congestion'],
      minAgeYears: 12,
      maxAgeYears: 120,
      allowedFrequencies: ['acute'],
      dosage: '60 mg every 4–6 hours',
      notes: 'Use with caution in hypertension; check local regulations.',
      contraindications: ['uncontrolled hypertension']
    },
    {
      name: 'Phenylephrine Nasal Drops (Pediatric)',
      symptoms: ['nasal congestion'],
      minAgeYears: 2,
      maxAgeYears: 12,
      allowedFrequencies: ['acute'],
      dosage: 'As per label for age; short-term only (<=3 days)',
      notes: 'Risk of rebound congestion if overused.',
      contraindications: []
    }
  ];

  await Medicine.deleteMany({});
  await Medicine.insertMany(sample);
  console.log(`Seeded ${sample.length} medicines.`);
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});




