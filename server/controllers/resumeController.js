const pdfParse = require('pdf-parse');
const db = require('../db');
const analyzeResume = require('../utils/claudeService');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const data = await pdfParse(req.file.buffer);
    const extractedText = data.text;

    if (!extractedText || extractedText.trim().length < 50) {
      return res.status(400).json({ message: 'Could not extract enough text from PDF' });
    }

    // Claude se analysis karwao
    const analysis = await analyzeResume(extractedText);

    const { rows } = await db.query(
      `INSERT INTO resume_analyzer.resumes (user_id, file_name, extracted_text, analysis)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [req.userId, req.file.originalname, extractedText, analysis]
    );

    res.status(201).json({
      message: 'Resume analyzed successfully',
      resumeId: rows[0].id,
      analysis,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT id AS "_id", file_name AS "fileName", analysis, created_at AS "createdAt"
       FROM resume_analyzer.resumes
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.userId]
    );

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT id AS "_id", user_id AS "user", file_name AS "fileName",
              extracted_text AS "extractedText", analysis,
              created_at AS "createdAt", updated_at AS "updatedAt"
       FROM resume_analyzer.resumes
       WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.userId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    if (err.code === '22P02') {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.status(500).json({ message: err.message });
  }
};
