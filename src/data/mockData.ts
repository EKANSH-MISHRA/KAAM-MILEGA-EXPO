export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    type: string;
    description: string;
    requirements: string[];
    postedDate: string;
}

export const mockJobs: Job[] = [
    {
        id: '1',
        title: 'Frontend Developer',
        company: 'Tech Solutions Inc',
        location: 'Mumbai, Maharashtra',
        salary: '₹8-12 LPA',
        type: 'Full-time',
        description: 'Looking for React developer',
        requirements: ['React', 'TypeScript', 'Tailwind'],
        postedDate: '2 days ago',
    },
    {
        id: '2',
        title: 'Graphic Designer',
        company: 'Creative Studio',
        location: 'Delhi, India',
        salary: '₹5-8 LPA',
        type: 'Full-time',
        description: 'Need experienced designer',
        requirements: ['Figma', 'Photoshop', 'Illustrator'],
        postedDate: '1 week ago',
    },
    {
        id: '3',
        title: 'Marketing Manager',
        company: 'Brand Builders',
        location: 'Bangalore, Karnataka',
        salary: '₹10-15 LPA',
        type: 'Full-time',
        description: 'Lead marketing team',
        requirements: ['5+ years exp', 'Digital Marketing', 'Team Management'],
        postedDate: '3 days ago',
    },
    {
        id: '4',
        title: 'Backend Developer',
        company: 'DataTech Corp',
        location: 'Pune, Maharashtra',
        salary: '₹9-14 LPA',
        type: 'Full-time',
        description: 'Node.js backend developer needed',
        requirements: ['Node.js', 'MongoDB', 'Express'],
        postedDate: '4 days ago',
    },
    {
        id: '5',
        title: 'UI/UX Designer',
        company: 'Design Hub',
        location: 'Mumbai, Maharashtra',
        salary: '₹6-10 LPA',
        type: 'Full-time',
        description: 'Creative UI/UX designer wanted',
        requirements: ['Figma', 'Sketch', 'User Research'],
        postedDate: '5 days ago',
    },
    {
        id: '6',
        title: 'Data Analyst',
        company: 'Analytics Pro',
        location: 'Hyderabad, Telangana',
        salary: '₹7-11 LPA',
        type: 'Full-time',
        description: 'Data analysis and visualization expert',
        requirements: ['Python', 'SQL', 'Tableau'],
        postedDate: '1 week ago',
    },
    {
        id: '7',
        title: 'DevOps Engineer',
        company: 'Cloud Systems',
        location: 'Bangalore, Karnataka',
        salary: '₹12-18 LPA',
        type: 'Full-time',
        description: 'Experienced DevOps engineer',
        requirements: ['AWS', 'Docker', 'Kubernetes'],
        postedDate: '3 days ago',
    },
    {
        id: '8',
        title: 'Content Writer',
        company: 'Media House',
        location: 'Delhi, India',
        salary: '₹4-6 LPA',
        type: 'Full-time',
        description: 'Creative content writer',
        requirements: ['SEO', 'Blog Writing', 'Research'],
        postedDate: '2 days ago',
    },
    {
        id: '9',
        title: 'Sales Executive',
        company: 'Sales Masters',
        location: 'Mumbai, Maharashtra',
        salary: '₹3-5 LPA + Incentives',
        type: 'Full-time',
        description: 'Dynamic sales professional needed',
        requirements: ['Communication', 'Sales Experience', 'Client Management'],
        postedDate: '1 day ago',
    },
    {
        id: '10',
        title: 'HR Manager',
        company: 'People First',
        location: 'Pune, Maharashtra',
        salary: '₹8-12 LPA',
        type: 'Full-time',
        description: 'HR manager for growing company',
        requirements: ['HR Management', 'Recruitment', 'Employee Relations'],
        postedDate: '6 days ago',
    },
];

export interface JobSeeker {
    id: string;
    name: string;
    title: string;
    location: string;
    experience: string;
    skills: string[];
    bio: string;
    profileImage?: string;
    rating: number;
    availability: 'Available' | 'Busy' | 'Not Available';
    expectedSalary: string;
    education?: string;
    phone?: string;
    email?: string;
    workExperience?: {
        company: string;
        role: string;
        duration: string;
    }[];
    certifications?: string[];
}

export const mockJobSeekers: JobSeeker[] = [
    {
        id: '1',
        name: 'Rahul Sharma',
        title: 'Senior Frontend Developer',
        location: 'Mumbai, Maharashtra',
        experience: '5 years',
        skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux'],
        bio: 'Passionate frontend developer with expertise in building scalable web applications. Love creating pixel-perfect UIs.',
        rating: 4.8,
        availability: 'Available',
        expectedSalary: '₹12-15 LPA',
        education: 'B.Tech in Computer Science',
        email: 'rahul.sharma@gmail.com',
        phone: '+91 98765 43210',
        workExperience: [
            { company: 'Tech Solutions Inc', role: 'Frontend Developer', duration: '2020-Present' },
            { company: 'StartupXYZ', role: 'Junior Developer', duration: '2018-2020' }
        ],
        certifications: ['AWS Certified Developer', 'React Advanced Certification']
    },
    {
        id: '2',
        name: 'Priya Patel',
        title: 'UI/UX Designer',
        location: 'Bangalore, Karnataka',
        experience: '4 years',
        skills: ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Prototyping'],
        bio: 'Creative designer focused on user-centered design. Experienced in designing mobile and web applications.',
        rating: 4.9,
        availability: 'Available',
        expectedSalary: '₹8-11 LPA',
        education: 'B.Des in Interaction Design',
        email: 'priya.patel@gmail.com',
        phone: '+91 98765 43211',
        workExperience: [
            { company: 'Design Hub', role: 'Senior UI/UX Designer', duration: '2021-Present' },
            { company: 'Creative Studio', role: 'UI Designer', duration: '2019-2021' }
        ],
        certifications: ['Google UX Design Certificate', 'Nielsen Norman Group UX Certification']
    },
    {
        id: '3',
        name: 'Amit Kumar',
        title: 'Full Stack Developer',
        location: 'Delhi, India',
        experience: '6 years',
        skills: ['Node.js', 'React', 'MongoDB', 'Express', 'AWS', 'Docker'],
        bio: 'Full stack developer with strong backend expertise. Built and deployed multiple production applications.',
        rating: 4.7,
        availability: 'Busy',
        expectedSalary: '₹15-18 LPA',
        education: 'M.Tech in Software Engineering',
        email: 'amit.kumar@gmail.com',
        phone: '+91 98765 43212',
        workExperience: [
            { company: 'DataTech Corp', role: 'Senior Full Stack Developer', duration: '2019-Present' },
            { company: 'WebSolutions', role: 'Backend Developer', duration: '2017-2019' }
        ],
        certifications: ['AWS Solutions Architect', 'MongoDB Certified Developer']
    },
    {
        id: '4',
        name: 'Sneha Reddy',
        title: 'Digital Marketing Specialist',
        location: 'Hyderabad, Telangana',
        experience: '3 years',
        skills: ['SEO', 'Google Ads', 'Social Media Marketing', 'Content Strategy', 'Analytics'],
        bio: 'Results-driven digital marketer with proven track record in increasing online visibility and conversions.',
        rating: 4.6,
        availability: 'Available',
        expectedSalary: '₹6-9 LPA',
        education: 'MBA in Marketing',
        email: 'sneha.reddy@gmail.com',
        phone: '+91 98765 43213',
        workExperience: [
            { company: 'Brand Builders', role: 'Digital Marketing Specialist', duration: '2021-Present' },
            { company: 'Marketing Pro', role: 'SEO Executive', duration: '2020-2021' }
        ],
        certifications: ['Google Ads Certification', 'HubSpot Content Marketing']
    },
    {
        id: '5',
        name: 'Vikram Singh',
        title: 'DevOps Engineer',
        location: 'Pune, Maharashtra',
        experience: '5 years',
        skills: ['Kubernetes', 'Docker', 'Jenkins', 'AWS', 'Terraform', 'CI/CD'],
        bio: 'DevOps engineer specializing in cloud infrastructure and automation. Passionate about improving deployment processes.',
        rating: 4.8,
        availability: 'Available',
        expectedSalary: '₹14-17 LPA',
        education: 'B.Tech in Information Technology',
        email: 'vikram.singh@gmail.com',
        phone: '+91 98765 43214',
        workExperience: [
            { company: 'Cloud Systems', role: 'Senior DevOps Engineer', duration: '2020-Present' },
            { company: 'TechOps Inc', role: 'DevOps Engineer', duration: '2018-2020' }
        ],
        certifications: ['AWS DevOps Professional', 'Kubernetes Administrator']
    },
    {
        id: '6',
        name: 'Anjali Mehta',
        title: 'Data Analyst',
        location: 'Mumbai, Maharashtra',
        experience: '3 years',
        skills: ['Python', 'SQL', 'Tableau', 'Power BI', 'Excel', 'Data Visualization'],
        bio: 'Data analyst with strong analytical skills. Expert in transforming raw data into actionable insights.',
        rating: 4.5,
        availability: 'Available',
        expectedSalary: '₹7-10 LPA',
        education: 'M.Sc in Data Science',
        email: 'anjali.mehta@gmail.com',
        phone: '+91 98765 43215',
        workExperience: [
            { company: 'Analytics Pro', role: 'Data Analyst', duration: '2021-Present' },
            { company: 'Data Insights', role: 'Junior Analyst', duration: '2020-2021' }
        ],
        certifications: ['Google Data Analytics Certificate', 'Tableau Desktop Specialist']
    },
    {
        id: '7',
        name: 'Karan Verma',
        title: 'Backend Developer',
        location: 'Bangalore, Karnataka',
        experience: '4 years',
        skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Microservices', 'REST API'],
        bio: 'Backend developer with expertise in building scalable microservices architecture. Strong problem-solving skills.',
        rating: 4.7,
        availability: 'Not Available',
        expectedSalary: '₹10-13 LPA',
        education: 'B.Tech in Computer Science',
        email: 'karan.verma@gmail.com',
        phone: '+91 98765 43216',
        workExperience: [
            { company: 'Enterprise Solutions', role: 'Backend Developer', duration: '2020-Present' },
            { company: 'CodeCraft', role: 'Java Developer', duration: '2019-2020' }
        ],
        certifications: ['Oracle Java Certification', 'Spring Professional']
    },
    {
        id: '8',
        name: 'Neha Gupta',
        title: 'Content Writer',
        location: 'Delhi, India',
        experience: '2 years',
        skills: ['SEO Writing', 'Blog Writing', 'Copywriting', 'Research', 'Content Strategy'],
        bio: 'Creative content writer with a knack for storytelling. Experienced in writing for tech and lifestyle brands.',
        rating: 4.4,
        availability: 'Available',
        expectedSalary: '₹4-6 LPA',
        education: 'BA in English Literature',
        email: 'neha.gupta@gmail.com',
        phone: '+91 98765 43217',
        workExperience: [
            { company: 'Media House', role: 'Content Writer', duration: '2022-Present' },
            { company: 'Content Creators', role: 'Junior Writer', duration: '2021-2022' }
        ],
        certifications: ['HubSpot Content Marketing', 'Google Analytics']
    },
    {
        id: '9',
        name: 'Rohan Joshi',
        title: 'Mobile App Developer',
        location: 'Pune, Maharashtra',
        experience: '4 years',
        skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Firebase', 'TypeScript'],
        bio: 'Mobile app developer passionate about creating smooth user experiences. Built 10+ apps with 1M+ downloads.',
        rating: 4.9,
        availability: 'Available',
        expectedSalary: '₹11-14 LPA',
        education: 'B.Tech in Computer Engineering',
        email: 'rohan.joshi@gmail.com',
        phone: '+91 98765 43218',
        workExperience: [
            { company: 'Mobile First', role: 'Senior Mobile Developer', duration: '2021-Present' },
            { company: 'App Innovators', role: 'Mobile Developer', duration: '2019-2021' }
        ],
        certifications: ['Google Associate Android Developer', 'Meta React Native']
    },
    {
        id: '10',
        name: 'Divya Iyer',
        title: 'HR Manager',
        location: 'Bangalore, Karnataka',
        experience: '6 years',
        skills: ['Recruitment', 'Employee Relations', 'Performance Management', 'HR Policies', 'Training'],
        bio: 'Experienced HR professional with expertise in talent acquisition and employee engagement. Built high-performing teams.',
        rating: 4.6,
        availability: 'Busy',
        expectedSalary: '₹9-12 LPA',
        education: 'MBA in Human Resources',
        email: 'divya.iyer@gmail.com',
        phone: '+91 98765 43219',
        workExperience: [
            { company: 'People First', role: 'HR Manager', duration: '2020-Present' },
            { company: 'Talent Solutions', role: 'HR Executive', duration: '2017-2020' }
        ],
        certifications: ['SHRM-CP', 'HRCI PHR']
    },
    {
        id: '11',
        name: 'Arjun Nair',
        title: 'Graphic Designer',
        location: 'Mumbai, Maharashtra',
        experience: '3 years',
        skills: ['Photoshop', 'Illustrator', 'InDesign', 'Branding', 'Print Design'],
        bio: 'Creative graphic designer with a passion for visual storytelling. Specialized in brand identity and print design.',
        rating: 4.5,
        availability: 'Available',
        expectedSalary: '₹5-8 LPA',
        education: 'B.Des in Graphic Design',
        email: 'arjun.nair@gmail.com',
        phone: '+91 98765 43220',
        workExperience: [
            { company: 'Creative Studio', role: 'Graphic Designer', duration: '2021-Present' },
            { company: 'Design Agency', role: 'Junior Designer', duration: '2020-2021' }
        ],
        certifications: ['Adobe Certified Professional']
    },
    {
        id: '12',
        name: 'Pooja Desai',
        title: 'Product Manager',
        location: 'Hyderabad, Telangana',
        experience: '5 years',
        skills: ['Product Strategy', 'Agile', 'User Stories', 'Roadmapping', 'Stakeholder Management'],
        bio: 'Product manager with strong technical background. Successfully launched 5+ products from concept to market.',
        rating: 4.8,
        availability: 'Available',
        expectedSalary: '₹16-20 LPA',
        education: 'B.Tech + MBA',
        email: 'pooja.desai@gmail.com',
        phone: '+91 98765 43221',
        workExperience: [
            { company: 'Product Innovations', role: 'Senior Product Manager', duration: '2021-Present' },
            { company: 'TechStart', role: 'Product Manager', duration: '2019-2021' }
        ],
        certifications: ['Certified Scrum Product Owner', 'Product Management Certificate']
    }
];

export const services = [
    'Plumber',
    'Electrician',
    'Carpenter',
    'Painter',
    'Home Cleaning',
    'Mechanic',
    'Salon at Home',
    'Photographer',
    'Tap Repair',
    'Pipe Fitting',
    'Tank Cleaning',
    'Bathroom Fitting',
    'Drainage Cleaning',
    'Leak Repair',
    'Wiring Repair',
    'Switch Installation',
    'Fan Installation',
    'Light Fitting',
    'AC Installation',
    'MCB Repair',
    'Furniture Repair',
    'Door Fitting',
    'Cabinet Making',
    'Bed Repair',
    'Window Repair',
    'Custom Furniture',
    'Wall Painting',
    'Exterior Painting',
    'Texture Painting',
    'Waterproofing',
    'Polish Work',
    'Stencil Art',
    'Deep Cleaning',
    'Bathroom Cleaning',
    'Kitchen Cleaning',
    'Sofa Cleaning',
    'Carpet Cleaning',
    'Pest Control',
    'Bike Service',
    'Car Service',
    'Oil Change',
    'Tire Replacement',
    'AC Repair',
    'General Checkup',
    'Haircut',
    'Hair Coloring',
    'Facial',
    'Manicure',
    'Massage',
    'Makeup',
    'Event Photography',
    'Portrait Shoot',
    'Product Photography',
    'Wedding Photography',
    'Video Shoot',
    'Drone Photography',
];
