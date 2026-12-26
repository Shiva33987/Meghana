# Replica Recon Map — Renova Hospitals -> Meghana Hospital

## 1. Sources
| Source | URL / Origin | What it provides |
| --- | --- | --- |
| Public Website | https://renovahospitals.com/ | Multi-specialty & cancer care hospital network structure, centres of excellence, branches, doctors, 24/7 helpline |
| Brand Logo | User uploaded logo (`media_1798270104933_b2e05537.jpg`) | Crimson Red (`#C82032`) heart + cross, Royal Blue (`#0072BC`) caring hand, oval medallion, "MEGHANA HOSPITAL" wordmark |

## 2. Screen Inventory
| ID | Screen | Route | Purpose | Key Components | States |
| --- | --- | --- | --- | --- | --- |
| S01 | Cinematic Preloader | `/` (overlay) | Branded intro animation (hand + heart -> move left -> MEGHANA HOSPITAL text) | Animated SVG Logo, Skip button | animating, complete, reduced-motion |
| S02 | Homepage | `/` | Primary hospital portal & conversion hub | TopBar, Navbar, HeroSlider, QuickActionBar, CentresOfExcellence, AboutCounters, DoctorsCarousel, TechInfra, BranchesGrid, HealthPackages, Testimonials, HealthBlogs, Footer | default, mobile, interactive filters |
| S03 | About Us | `/about` | Hospital mission, leadership, NABH accreditation, milestones | PageHero, MissionVision, LeadershipCards, Accreditations | default, mobile |
| S04 | Specialities | `/specialities` & `/specialities/[slug]` | Browse 12+ clinical departments & 5 flagship institutes | CategoryFilter, SpecialityCards, DepartmentDetail, RelatedDoctors | all, filtered, detail |
| S05 | Doctors Directory | `/doctors` | Search & filter 500+ specialists by specialty & branch | SearchInput, SpecialtySelect, BranchSelect, DoctorCards | filled, filtered, empty |
| S06 | Branches / Locations | `/branches` | Explore hospital centres across Hyderabad & regions | CityFilter, BranchCards, MapInfo, HelplineCTA | all, filtered |
| S07 | Health Packages | `/health-packages` | Preventive health checkups & screening plans | PackageCards, InclusionsModal, BookPackageCTA | default, modal-open |
| S08 | Book Appointment | `/book-appointment` | Multi-step appointment booking flow | Stepper, BranchPicker, SpecialtyPicker, DoctorPicker, SlotPicker, PatientForm, ConfirmationCard | step1..step4, error, confirmed |
| S09 | Contact & Emergency | `/contact` | 24/7 helpline, enquiry form, corporate office | EmergencyBanner, ContactForm, BranchContacts | default, submitting, submitted |

## 3. Core User Flows
- **F01 Book Appointment**: S02 (Quick Bar / Header CTA) -> S08 (Branch -> Specialty -> Doctor -> Date/Slot -> Details) -> Confirmed Booking ID (4 clicks on happy path)
- **F02 Find a Specialist**: S02 / Header -> S05 (Filter by Specialty/Branch) -> Book Appointment with pre-selected Doctor
- **F03 Explore Centre of Excellence**: S02 (Centres Grid) -> S04 (`/specialities/[slug]`) -> View treatments & doctors -> Book
- **F04 Gravitas AI & Voice Concierge**: Floating Widget (any page) -> Ask by text or voice -> Triage/Info -> Direct link to S08 or S05

