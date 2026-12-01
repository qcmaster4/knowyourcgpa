export type TrackId = 'aiml' | 'csec'
export type MdmId = 'bi' | 'ie' | 'bd' | 'rb'
export type VecId = 'vec02' | 'vec03' | 'vec04' | 'vec05'
export type SemNo = 5 | 6 | 7 | 8
export type AnySemNo = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export type Marks = { isa: number; mse?: number; ese?: number }
export type Course = {
  id: string // unique, stable (used as storage key)
  code: string
  name: string
  kind: 'theory' | 'lab' | 'other'
  credits: number
  marks: Marks // maxima; total = isa + (mse ?? 0) + (ese ?? 0)
  tag?: string // small label, e.g. "Summer-break credits"
}

// Standard 2-credit theory: ISA 15, MSE 20, ESE 40 (=75). Standard 1-credit lab: ISA 25, ESE 25 (=50).
const theory = (code: string, name: string): Course => ({
  id: `${code}T`,
  code: `${code}T`,
  name,
  kind: 'theory',
  credits: 2,
  marks: { isa: 15, mse: 20, ese: 40 },
})

const lab = (code: string, name: string): Course => ({
  id: `${code}P`,
  code: `${code}P`,
  name: `${name} Lab`,
  kind: 'lab',
  credits: 1,
  marks: { isa: 25, ese: 25 },
})

const pair = (code: string, name: string): Course[] => [theory(code, name), lab(code, name)]

// 1-credit "Professional Competency Development": ISA 50 only (=50)
const pcd = (id: string, code: string, n: number): Course => ({
  id,
  code,
  name: `Professional Competency Development ${n}`,
  kind: 'other',
  credits: 1,
  marks: { isa: 50 },
})

export const TRACKS = {
  aiml: { id: 'aiml', short: 'AIML', name: 'Artificial Intelligence & Machine Learning' },
  csec: { id: 'csec', short: 'CSec', name: 'Computer Security' },
} as const

// Programme electives PE1..PE6 per track (each is theory 2cr + lab 1cr)
export const PROGRAMME_ELECTIVES: Record<
  TrackId,
  Record<'pe1' | 'pe2' | 'pe3' | 'pe4' | 'pe5' | 'pe6', { code: string; name: string }>
> = {
  aiml: {
    pe1: { code: 'PEIT21', name: 'Artificial Intelligence' },
    pe2: { code: 'PEIT25', name: 'Soft Computing' },
    pe3: { code: 'PEIT29', name: 'Probabilistic Graphical Model' },
    pe4: { code: 'PEIT33', name: 'Data Analytics & Visualization' },
    pe5: { code: 'PEIT37', name: 'Deep Learning' },
    pe6: { code: 'PEIT41', name: 'Natural Language Processing' },
  },
  csec: {
    pe1: { code: 'PEIT24', name: 'Computer & Network Security' },
    pe2: { code: 'PEIT28', name: 'System Security & Ethical Hacking' },
    pe3: { code: 'PEIT32', name: 'Digital Forensics' },
    pe4: { code: 'PEIT36', name: 'Mobile & Wireless Security' },
    pe5: { code: 'PEIT40', name: 'Malware Analysis' },
    pe6: { code: 'PEIT44', name: 'Web Application Security' },
  },
}

// MDM Course 3 (Semester 5): 4 credits, ISA 45 + MSE 30 + ESE 50 (=125)
export const MDM_COURSE3: Record<MdmId, { title: string; code: string; name: string }> = {
  bi: {
    title: 'Bioinformatics',
    code: 'MDMBI03',
    name: 'Machine Learning Applications in Bioinformatics',
  },
  ie: {
    title: 'Innovation, Entrepreneurial & Venture Development',
    code: 'MDMIE03',
    name: 'Innovation Management and Scaling Startups',
  },
  bd: {
    title: 'Business Development, Marketing & Finance',
    code: 'MDMBD03',
    name: 'Strategic Marketing and Business Planning',
  },
  rb: {
    title: 'Robotics',
    code: 'MDMRB03',
    name: 'Intelligent Mobile Robotics',
  },
}

// Value Education Course (Semester 5): 2 credits, ISA 15 + MSE 20 + ESE 40 (=75)
export const VEC_OPTIONS: Record<VecId, { code: string; name: string }> = {
  vec02: { code: 'VEC02', name: 'E-waste and Environmental Management' },
  vec03: { code: 'VEC03', name: 'Universal Human Values' },
  vec04: { code: 'VEC04', name: 'Responsibility towards Sustainable Environment' },
  vec05: { code: 'VEC05', name: 'Four Pillars of Democratic Nation' },
}

// Semesters 1-4: SGPA only. Credits kept for the optional credit-weighted method.
export const SGPA_ONLY_SEMESTERS = [
  { sem: 1, credits: 20 },
  { sem: 2, credits: 19 },
  { sem: 3, credits: 24 },
  { sem: 4, credits: 22 },
] as const

export const SEMESTER_CREDITS: Record<AnySemNo, number> = {
  1: 20,
  2: 19,
  3: 24,
  4: 22,
  5: 28,
  6: 18,
  7: 22,
  8: 10,
}

export const TOTAL_PROGRAM_CREDITS = 163

export function buildSemester(sem: SemNo, p: { track: TrackId; mdm: MdmId; vec: VecId }): Course[] {
  const pe = PROGRAMME_ELECTIVES[p.track]
  const peCourses = (k: keyof typeof pe) => pair(pe[k].code, pe[k].name)
  switch (sem) {
    case 5:
      return [
        ...pair('PCIT10', 'Data Warehousing & Mining'),
        ...pair('PCIT15', 'Machine Learning'),
        ...pair('PCIT12', 'Software Engineering with WDL'),
        ...pair('PCIT03', 'Computer Graphics'),
        ...peCourses('pe1'),
        {
          id: MDM_COURSE3[p.mdm].code,
          code: MDM_COURSE3[p.mdm].code,
          name: MDM_COURSE3[p.mdm].name,
          kind: 'theory',
          credits: 4,
          marks: { isa: 45, mse: 30, ese: 50 },
          tag: 'MDM',
        },
        {
          id: VEC_OPTIONS[p.vec].code,
          code: VEC_OPTIONS[p.vec].code,
          name: VEC_OPTIONS[p.vec].name,
          kind: 'theory',
          credits: 2,
          marks: { isa: 15, mse: 20, ese: 40 },
          tag: 'Value Education',
        },
        pcd('OEC15', 'OEC15', 2),
        {
          id: 'PRJIT05',
          code: 'PRJIT05',
          name: 'Specialization-Based Project',
          kind: 'other',
          credits: 2,
          marks: { isa: 25, ese: 50 },
        },
        {
          id: 'OEC01',
          code: 'OEC01',
          name: 'Collaborative Inter-Institute Studies',
          kind: 'other',
          credits: 4,
          marks: { isa: 125 },
          tag: 'Summer-break credits',
        },
      ]
    case 6:
      return [
        ...pair('PCIT13', 'Cloud Computing'),
        { id: 'PCIT16', code: 'PCIT16', name: 'DevOps Lab', kind: 'lab', credits: 2, marks: { isa: 50, ese: 25 } },
        ...pair('PCIT14', 'Software Testing & Quality Assurance'),
        ...peCourses('pe2'),
        ...peCourses('pe3'),
        pcd('MDM03', 'MDM03', 3),
        {
          id: 'PRJIT04',
          code: 'PRJIT04',
          name: 'Project-1 (Synopsis)',
          kind: 'other',
          credits: 3,
          marks: { isa: 50, ese: 50 },
        },
      ]
    case 7:
      return [
        ...pair('PCIT53', 'Distributed Computing'),
        ...peCourses('pe4'),
        ...peCourses('pe5'),
        ...peCourses('pe6'),
        {
          id: 'PRJIT03',
          code: 'PRJIT03',
          name: 'Project-2 (Final)',
          kind: 'other',
          credits: 4,
          marks: { isa: 75, ese: 50 },
        },
        pcd('MDM04', 'MDM04', 4),
        {
          id: 'OJT01',
          code: 'OJT01',
          name: 'Industry Internship 1',
          kind: 'other',
          credits: 5,
          marks: { isa: 75, ese: 75 },
          tag: 'Summer-break credits',
        },
      ]
    case 8:
      return [
        {
          id: 'OJT02',
          code: 'OJT02',
          name: 'Industry Internship 2',
          kind: 'other',
          credits: 7,
          marks: { isa: 100, ese: 100 },
        },
        {
          id: 'RM01',
          code: 'RM01',
          name: 'Research Methodology',
          kind: 'theory',
          credits: 3,
          marks: { isa: 20, mse: 30, ese: 50 },
        },
      ]
  }
}

function assertCurriculumTotals(): void {
  const expected: Record<SemNo, number> = { 5: 28, 6: 18, 7: 22, 8: 10 }
  const tracks: TrackId[] = ['aiml', 'csec']
  const mdms: MdmId[] = ['bi', 'ie', 'bd', 'rb']
  const vecs: VecId[] = ['vec02', 'vec03', 'vec04', 'vec05']

  for (const track of tracks) {
    for (const mdm of mdms) {
      for (const vec of vecs) {
        let upperTotal = 0
        for (const sem of [5, 6, 7, 8] as const) {
          const courses = buildSemester(sem, { track, mdm, vec })
          const sum = courses.reduce((acc, c) => acc + c.credits, 0)
          if (sum !== expected[sem]) {
            throw new Error(`Curriculum credit mismatch for sem ${sem} (${track}/${mdm}/${vec}): got ${sum}, expected ${expected[sem]}`)
          }
          upperTotal += sum
        }
        const lowerTotal = SGPA_ONLY_SEMESTERS.reduce((acc, s) => acc + s.credits, 0)
        if (lowerTotal + upperTotal !== TOTAL_PROGRAM_CREDITS) {
          throw new Error(`Total program credits mismatch: got ${lowerTotal + upperTotal}, expected ${TOTAL_PROGRAM_CREDITS}`)
        }
      }
    }
  }
}

if (process.env.NODE_ENV !== 'production') {
  assertCurriculumTotals()
}
