-- NULL preserves the original teacher-group rules for existing registrations.
ALTER TABLE admissions ADD COLUMN study_subjects TEXT;
