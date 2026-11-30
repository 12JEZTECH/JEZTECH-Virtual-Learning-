# Class and subject selection

Learners register with a curriculum class level and one or more subjects. They do not choose a teacher. The server validates the subjects for the level and assigns an active registration coordinator, preferring a teacher who already offers a matching class. Administrator admission approval is still required. Changing approved choices returns admission to pending; existing payments, submitted work and account records remain intact.

After approval, matching teaching classes are enrolled automatically by level and selected subject, including when classes are created later or different subjects have different teachers. Staff exemptions and explicitly removed enrolments remain authoritative. Learners still need valid learning access to enter live classes. New selection-based access applies to the original individual-learning portal, not membership of a school tenant. School memberships and school academic records remain separate.

Existing registrations have a NULL study_subjects field after migration 0047 and retain their original teacher-group access until they request a class/subject change. No existing learner is silently transferred to another class or teaching group.

Teachers and administrators create classes in Class control hub. Topics load for the chosen level and subject from their imported outlines, the shipped topic catalogue and existing lesson headings. If no topic is supplied, the server chooses an available topic; when none is available, it asks the teacher to enter one. School lesson preparation also includes a topic picker. Notes are not invented or imported merely by selecting a topic.
