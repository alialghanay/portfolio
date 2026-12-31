**Comprehensive Pathology System (CPS)** is my graduation project: a system for running a hospital pathology department, built by a team of two at the request of Tripoli Central Hospital and presented in Fall 2024.

This page is the full story of the project, shortened from our Arabic graduation report: the problem, the requirements, the design, the technology and the testing.

**Source code:** [github.com/alialghanay/cps](https://github.com/alialghanay/cps), open for anyone to use.

**Full report:** [Download the graduation report (PDF in Arabic, 232 pages, 11.6 MB)](/notes-assets/{{files}}/CPS-Report.pdf). Personal details in some screenshots are hidden.

| At a glance | |
| --- | --- |
| Client | Pathology department, Tripoli Central Hospital |
| Team | Two students |
| Products | Web app for staff, phone app for patients, one shared server |
| Specified use cases | 37 |
| Database tables documented | 18 |
| Black-box test cases | 36, all passed |

## Background

A pathology department examines tissue and fluid samples and writes the report that a diagnosis depends on. Many cities have no such department, so patients travel to Tripoli to hand over a sample, and often travel again to collect the result.

We met the head of the department to learn how the work was done. Patient details were typed by hand into Microsoft Access files. Results reached patients by phone call or in person, and nothing told a patient that a sample was ready.

## The problem

- **Scattered data.** Records lived in Excel sheets and separate desktop programs that did not work together.
- **Paper records.** Handwritten files made mistakes more likely and slowed down documentation and analysis.
- **Late results.** With no central system, patients from distant areas had to travel to deliver samples or collect results.
- **Disconnected departments.** Medical information was hard to pass from one department to another.
- **No live tracking.** Nobody could see where a sample was in the process.

The existing Access system was simple and kept patients in one database. It had no statistics, no overall supervision, little control over who could do what, and no way for patients to follow their case.

## Goals

- Keep patients, samples, diagnoses and reports in one place.
- Turn reviewing a diagnosis into clear, ordered steps.
- Let patients read their results from wherever they are.
- Improve communication between departments, and between doctors and patients.
- Give researchers and planners figures on how common each disease is, which also helps estimate the medicines needed.

## Who uses it

Each person sees only what their role allows.

| Role | Main tasks in the requirements |
| --- | --- |
| Patient | Follow the sample's progress, read their own data and report, send feedback |
| Reception | Register patients, edit their files, add or remove samples, print reports |
| Data entry | Complete the files, samples and diagnoses assigned to them |
| Senior house officer (SHO) | Add and edit diagnoses, manage samples, view statistics |
| Specialist and consultant | The same, plus approve or reject diagnoses and assign files to an SHO or data entry clerk |
| Administrator | All of the above, plus manage doctors, staff, medical facilities and accounts |

Everyone can sign in and out, reset a password and print reports. The staff app also has a speech-to-text tool, so a doctor can dictate notes and correct the text before saving it.

![What a patient can do: send feedback, follow the sample, view their own data]({{files}}/patient-use-cases.png)

*Patient use cases: send feedback, follow the sample's progress and view their own data.*

## From sample to report

1. Reception or a doctor opens a **file** for the patient with personal details, clinical data and the referring facility.
2. One or more **samples** are added to the file, each with its type, source and date.
3. An administrator, specialist or consultant **assigns** the file to an SHO and a data entry clerk.
4. The doctor records what is seen by eye (macroscopic), what is seen under the microscope (microscopic), and the **diagnosis**.
5. A senior doctor **approves or rejects** the diagnosis.
6. Once approved, the **report** is ready to print, and the patient can download it as a PDF.

The patient watches the same journey in the phone app as four stages: sample received, being diagnosed, waiting for approval, ready to download.

![Activity diagram of the patient's path from signing in to saving the report]({{files}}/patient-flow.png)

*Activity diagram: the patient signs in, sees their details, and downloads the report once it is ready.*

## Quality requirements

These are the targets we set during analysis.

- **Speed:** answer any request within 2 seconds under normal conditions, with many people working at once.
- **Ease of use:** clear, consistent screens, and messages that say what went wrong and how to fix it.
- **Security:** encrypted passwords, permissions for each role, protection from SQL injection, and patient files open only to authorised people.
- **Reliability:** available around the clock, with quick recovery after a failure.
- **Maintenance and growth:** documented code, automated tests, and room for new features without rebuilding the system.

## How we worked

We chose a **modified waterfall model**. The requirements were clear enough for ordered phases, and unlike the classic waterfall it lets you return to an earlier phase when something needs to change.

We gathered requirements in three ways: studying similar systems, including the department's Access system; interviewing the head of the department; and brainstorming sessions, some with stakeholders.

| Risk we planned for | Likelihood | Our answer |
| --- | --- | --- |
| Missing deadlines | Very low | Task tracking with automatic reminders |
| Difficulty getting information from specialists and patients | Medium | Earlier reports, professional networks and questionnaires |
| Very large amounts of data | Medium | Cloud storage and automatic archiving of old data |
| Requirements changing midway | Medium | Thorough early analysis with doctors and end users |

## Architecture

CPS has two apps that talk to one server through a REST API.

| Part | Technology | Purpose |
| --- | --- | --- |
| Staff web app | Next.js, TypeScript, Tailwind CSS | Daily work of the department |
| Patient phone app | Flutter, Dart | Sample tracking and reports |
| Server | Python, Django REST Framework | Business rules, permissions and data |
| Database | PostgreSQL | Storage |

The main libraries behind each part:

- **Web:** Redux Toolkit for state, Axios for requests, Zod for checking input, NextAuth for sign-in, Recharts for charts and React-pdf for reports.
- **Phone:** Bloc for state, Dio for requests, GoRouter for navigation and Shared Preferences for local settings.
- **Server:** Simple JWT for sign-in tokens, django-filter for search, WeasyPrint for PDF files, and pandas with openpyxl for spreadsheet data.

## Database design

The **file** is the centre of the database. It connects a patient to their clinical data, samples and diagnosis, and records who created it, who last changed it and who is responsible for it.

| Group | Tables | What they hold |
| --- | --- | --- |
| People | User, Patient, Doctor, Employee | One shared account table, with extra details for each kind of user |
| Case | File, Clinic Data, Sample, Diagnosis | The medical work itself, including file status and approval |
| Anatomy | System, Organ, SubOrgan, Cytology, Tumor | Fixed lists that keep samples and diagnoses consistent |
| Places | Medical Facility, Department, Nationality, City | Where patients and referrals come from |
| Security | OTP | One-time codes for password resets |

Body systems contain organs, and organs contain sub-organs. Fluid (cytology) samples link directly to a body system. Choosing from these lists instead of typing freely is what makes the statistics possible.

## The interfaces

**Staff web app**

- **Home:** the latest medical reports, with charts of file status and completion over time.
- **Records:** doctors, staff and medical facilities, with search, editing and switching accounts on or off.
- **Enquiries:** the patient list, where files are added, edited, assigned and followed.
- **Diagnosis:** sample details, findings and approval.

![Home screen of the staff web app]({{files}}/staff-dashboard.png)

*The home screen: recent medical reports and charts of file status. Patient details are hidden.*

![Empty form for adding a new patient file]({{files}}/new-file-form.png)

*Adding a new file: personal details first, then clinical data.*

**Patient phone app**

- Sign in and reset a forgotten password.
- See personal details and the four stages of the report.
- Open the final report and download it as a PDF.

![Home screen of the patient app]({{files}}/patient-app-home.png)

*The home screen of the patient app, with the four stages of the report.*

## Testing

**Black-box testing** checked the system from the outside, using empty fields, wrong formats, repeated names and correct data. All 36 cases gave the expected result.

| Area | Cases | Examples |
| --- | --- | --- |
| Adding a doctor account | 6 | Weak or mismatched password, repeated username |
| Signing in | 4 | Wrong password, unknown user, empty fields |
| Requesting a password reset | 5 | Invalid email, missing account type |
| Adding a medical facility | 4 | Invalid email, no facility type |
| Adding an employee | 5 | Repeated username, password rules |
| Editing a diagnosis | 6 | Invalid sample date, missing tumour type |
| Adding a patient file | 6 | Invalid birth date or phone number |

**White-box testing** checked the code itself with automated tests on the server:

- the three steps of a password reset: request a code, verify it, set the new password
- switching a user's account on and off
- listing and creating employees, and the full set of doctor operations
- the rule that a cytology test must belong to a cytology system, not an organ system

## What comes next

The planned next step is **visual question answering**. A doctor would upload a medical image, ask a question such as "What type of mass is this?", and get an answer from an AI model. The plan is to start from an open-source model on Hugging Face, train it further on medical images, and improve it over time with feedback from doctors.

## Closing thoughts

We don't claim the project is perfect, but we gave it our best. We learned a great deal from the obstacles along the way, and it opened new directions for us in software development. If you want to study it, use it or build on it, the [source code](https://github.com/alialghanay/cps) is there for you.
