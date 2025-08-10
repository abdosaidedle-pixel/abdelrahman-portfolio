import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code, 
  Database, 
  Palette, 
  Globe,
  Award,
  User,
  Briefcase,
  GraduationCap,
  ChevronDown,
  Menu,
  X,
  Star,
  Download,
  Instagram,
  Facebook,
  Languages,
  Plus,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import heroImage from './assets/hero-image.png'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [language, setLanguage] = useState('ar')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'certificates', 'contact']
      const scrollPosition = window.scrollY + 100
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar')
  }

  const content = {
    ar: {
      name: 'عبدالرحمن سعيد',
      title: 'مطور ويب محترف',
      subtitle: 'متخصص في Frontend Development',
      description: 'طالب في كلية الحاسبات بالجامعة العربية المفتوحة، أسعى لتطوير تطبيقات ويب حديثة ومبتكرة باستخدام أحدث التقنيات',
      navigation: {
        home: 'الرئيسية',
        about: 'عنّي',
        skills: 'المهارات',
        projects: 'المشاريع',
        certificates: 'الشهادات',
        contact: 'التواصل'
      },
      buttons: {
        viewWork: 'استعرض أعمالي',
        contactMe: 'تواصل معي',
        sendMessage: 'إرسال رسالة',
        call: 'اتصال',
        visit: 'زيارة',
        connect: 'تواصل',
        comingSoon: 'قريباً',
        downloadCV: 'تحميل السيرة الذاتية',
        viewMore: 'عرض المزيد',
        getStarted: 'ابدأ الآن'
      },
      sections: {
        about: {
          title: 'عنّي',
          subtitle: 'مطور ويب شغوف ومتخصص في تطوير الواجهات الأمامية، أدرس في كلية الحاسبات بالجامعة العربية المفتوحة',
          degree: 'بكالوريوس علوم الحاسوب',
          university: 'الجامعة العربية المفتوحة',
          period: '2022 - حتى الآن',
          personalInfo: 'نبذة شخصية',
          bio1: 'أنا مطور ويب محترف أسعى دائماً لتعلم أحدث التقنيات وتطبيقها في مشاريعي. أؤمن بأهمية كتابة كود نظيف وقابل للصيانة، وأحب العمل في فريق لتحقيق أفضل النتائج.',
          bio2: 'أتميز بقدرتي على حل المشاكل البرمجية المعقدة وتطوير واجهات مستخدم تفاعلية وجذابة. هدفي هو أن أصبح مطور ويب full-stack محترف ومساهم فعال في المجتمع التقني.',
          certificatesCount: 'شهادة احترافية',
        },
        skills: {
          title: 'المهارات التقنية',
          subtitle: 'مجموعة شاملة من المهارات التقنية في تطوير الويب والبرمجة',
          level: 'المستوى',
          categories: {
            frontend: 'تطوير الواجهات',
            backend: 'تطوير الخادم',
            database: 'قواعد البيانات',
            tools: 'الأدوات',
            design: 'التصميم',
            soft: 'المهارات الشخصية'
          }
        },
        projects: {
          title: 'مشاريعي',
          subtitle: 'سيتم إضافة المشاريع قريباً',
          comingSoon: 'قريباً سيتم إضافة مشاريعي الاحترافية هنا',
          addProject: 'إضافة مشروع جديد',
          viewAll: 'عرض جميع المشاريع'
        },
        certificates: {
          title: 'الشهادات والإنجازات',
          subtitle: 'الشهادات المهنية والدورات التدريبية التي حصلت عليها',
          issueDate: 'تاريخ الحصول:',
          credentialId: 'رقم الشهادة:',
          verified: 'معتمد',
          viewCredential: 'عرض الشهادة'
        },
        contact: {
          title: 'تواصل معي',
          subtitle: 'أهلاً بك للتواصل معي لمناقشة الفرص المهنية أو التعاون في المشاريع',
          email: 'البريد الإلكتروني',
          phone: 'الهاتف',
          github: 'GitHub',
          linkedin: 'LinkedIn',
          instagram: 'Instagram',
          facebook: 'Facebook',
          location: 'الموقع',
          availability: 'متاح للعمل'
        }
      },
      footer: {
        description: 'مطور ويب محترف متخصص في Frontend Development، طالب في كلية الحاسبات بالجامعة العربية المفتوحة',
        rights: '© 2025 عبدالرحمن سعيد. جميع الحقوق محفوظة.',
        builtWith: 'تم تطوير هذا الموقع باستخدام React و Tailwind CSS'
      }
    },
    en: {
      name: 'Abdelrahman Saeed',
      title: 'Professional Web Developer',
      subtitle: 'Frontend Development Specialist',
      description: 'Computer Science student at Arab Open University, passionate about developing modern and innovative web applications using the latest technologies',
      navigation: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        certificates: 'Certificates',
        contact: 'Contact'
      },
      buttons: {
        viewWork: 'View My Work',
        contactMe: 'Contact Me',
        sendMessage: 'Send Message',
        call: 'Call',
        visit: 'Visit',
        connect: 'Connect',
        comingSoon: 'Coming Soon',
        downloadCV: 'Download CV',
        viewMore: 'View More',
        getStarted: 'Get Started'
      },
      sections: {
        about: {
          title: 'About Me',
          subtitle: 'Passionate web developer specializing in frontend development, studying Computer Science at Arab Open University',
          education: 'Education & Experience',
          degree: 'Bachelor of Computer Science',
          university: 'Arab Open University',
          period: '2022 - Present',
          role: 'Professional Web Developer',
          specialization: 'Frontend Development Specialist',
          workPeriod: '2023 - Present',
          personalInfo: 'Personal Information',
          bio1: 'I am a professional web developer who constantly strives to learn the latest technologies and apply them in my projects. I believe in the importance of writing clean and maintainable code, and I love working in a team to achieve the best results.',
          bio2: 'I excel at solving complex programming problems and developing interactive and attractive user interfaces. My goal is to become a professional full-stack web developer and an effective contributor to the tech community.',
          certificatesCount: 'Professional Certificates',
       
        },
        skills: {
          title: 'Technical Skills',
          subtitle: 'Comprehensive set of technical skills in web development and programming',
          level: 'Level',
          categories: {
            frontend: 'Frontend',
            backend: 'Backend',
            database: 'Database',
            tools: 'Tools',
            design: 'Design',
            soft: 'Soft Skills'
          }
        },
        projects: {
          title: 'My Projects',
          subtitle: 'Projects will be added soon',
          comingSoon: 'My professional projects will be added here soon',
          addProject: 'Add New Project',
          viewAll: 'View All Projects'
        },
        certificates: {
          title: 'Certificates & Achievements',
          subtitle: 'Professional certificates and training courses I have obtained',
          issueDate: 'Issue Date:',
          credentialId: 'Credential ID:',
          verified: 'Verified',
          viewCredential: 'View Credential'
        },
        contact: {
          title: 'Contact Me',
          subtitle: 'Feel free to reach out to discuss career opportunities or project collaborations',
          email: 'Email',
          phone: 'Phone',
          github: 'GitHub',
          linkedin: 'LinkedIn',
          instagram: 'Instagram',
          facebook: 'Facebook',
          location: 'Location',
          availability: 'Available for Work'
        }
      },
      footer: {
        description: 'Professional web developer specializing in Frontend Development, Computer Science student at Arab Open University',
        rights: '© 2025 Abdelrahman Saeed. All rights reserved.',
        builtWith: 'Built with React and Tailwind CSS'
      }
    }
  }

  const skills = [
    { name: 'HTML/CSS', level: 95, category: 'frontend', icon: Code },
    { name: 'JavaScript', level: 90, category: 'frontend', icon: Code },
    { name: 'Python', level: 88, category: 'backend', icon: Database },
    { name: 'C++', level: 85, category: 'backend', icon: Code },
    { name: 'Java', level: 80, category: 'backend', icon: Code },
  ]

  const certificates = [
    {
      title: language === 'ar' ? 'تطوير الويب المتقدم' : 'Advanced Web Development',
      issuer: language === 'ar' ? 'مهاراتك' : 'Maharatech',
      date: '2024',
      credentialId: 'WD-2024-001',
      verified: true,
      featured: true
    },
    {
      title: language === 'ar' ? 'Python للمطورين' : 'Python for Developers',
      issuer: language === 'ar' ? 'وزارة الاتصالات وتقنية المعلومات' : 'Ministry of Communications and Information Technology',
      date: '2024',
      credentialId: 'PY-2024-002',
      verified: true,
      featured: true
    },
  
    {
      title: language === 'ar' ? 'JavaScript ES6+' : 'JavaScript ES6+',
      issuer: 'freeCodeCamp',
      date: '2023',
      credentialId: 'JS-2023-006',
      verified: true,
      featured: false
    },
   
    
    {
      title: language === 'ar' ? 'Node.js للمطورين' : 'Node.js for Developers',
      issuer: 'IBM',
      date: '2024',
      credentialId: 'NODE-2024-008',
      verified: true,
      featured: false
    },
    {
      title: language === 'ar' ? 'التصميم المتجاوب' : 'Responsive Web Design',
      issuer: 'Google',
      date: '2023',
      credentialId: 'RWD-2023-009',
      verified: true,
      featured: true
    },
    {
      title: language === 'ar' ? 'أساسيات الأمن السيبراني' : 'Cybersecurity Fundamentals',
      issuer: 'Cisco',
      date: '2024',
      credentialId: 'CYBER-2024-010',
      verified: true,
      featured: false
    }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const currentContent = content[language]

  // Loading Screen
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center text-white"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
          />
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold"
          >
            {currentContent.name}
          </motion.h2>
        </motion.div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 ${language === 'ar' ? 'rtl' : 'ltr'} relative overflow-x-hidden`}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: mousePosition.x / 50,
            y: mousePosition.y / 50,
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: -mousePosition.x / 30,
            y: -mousePosition.y / 30,
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-xl border-b border-gray-200/20 dark:border-gray-700/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
            >
              {currentContent.name}
            </motion.div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 rtl:space-x-reverse items-center">
              {[
                { id: 'home', label: currentContent.navigation.home },
                { id: 'about', label: currentContent.navigation.about },
                { id: 'skills', label: currentContent.navigation.skills },
                { id: 'projects', label: currentContent.navigation.projects },
                { id: 'certificates', label: currentContent.navigation.certificates },
                { id: 'contact', label: currentContent.navigation.contact }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20 shadow-lg'
                      : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg"
                      initial={false}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              ))}
              
              {/* Language Toggle */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleLanguage}
                  className="ml-4 border-2 hover:border-blue-500 transition-colors"
                >
                  <Languages className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'EN' : 'عر'}
                </Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
              >
                <Languages className="h-4 w-4" />
              </Button>
              <motion.button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-gray-200/20 dark:border-gray-700/20"
            >
              <div className="px-4 py-2 space-y-1">
                {[
                  { id: 'home', label: currentContent.navigation.home },
                  { id: 'about', label: currentContent.navigation.about },
                  { id: 'skills', label: currentContent.navigation.skills },
                  { id: 'projects', label: currentContent.navigation.projects },
                  { id: 'certificates', label: currentContent.navigation.certificates },
                  { id: 'contact', label: currentContent.navigation.contact }
                ].map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-${language === 'ar' ? 'right' : 'left'} px-3 py-3 text-base font-medium rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20'
                        : 'text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: language === 'ar' ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`text-center lg:text-${language === 'ar' ? 'right' : 'left'} space-y-6`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full text-sm font-medium text-blue-700 dark:text-blue-300 mb-4"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {currentContent.sections.contact.availability}
              </motion.div>

              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {language === 'ar' ? 'مرحباً، أنا' : 'Hello, I\'m'}{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {currentContent.name}
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {currentContent.title}
              </motion.p>

              <motion.p 
                className="text-lg md:text-xl text-blue-600 dark:text-blue-400 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {currentContent.subtitle}
              </motion.p>
              
              <motion.p 
                className={`text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto lg:mx-${language === 'ar' ? 'auto lg:mr-0' : '0'} leading-relaxed`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {currentContent.description}
              </motion.p>
              
              <motion.div 
                className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-${language === 'ar' ? 'start' : 'start'} pt-4`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    onClick={() => scrollToSection('projects')}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Briefcase className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                    {currentContent.buttons.viewWork}
                    <ArrowRight className={`${language === 'ar' ? 'mr-2' : 'ml-2'} h-5 w-5`} />
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => scrollToSection('contact')}
                    className="border-2 border-gray-300 hover:border-blue-500 px-8 py-4 text-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                  >
                    <Mail className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                    {currentContent.buttons.contactMe}
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="ghost"
                    className="px-8 py-4 text-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
                  >
                    <Download className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                    {currentContent.buttons.downloadCV}
                  </Button>
                </motion.div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="grid grid-cols-3 gap-8 pt-8"
              >
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600">2+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{currentContent.sections.about.yearsExperience}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-purple-600">15+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{currentContent.sections.about.projectsCount}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-pink-600">10+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{currentContent.sections.about.certificatesCount}</div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: language === 'ar' ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <img 
                    src={heroImage} 
                    alt={currentContent.name}
                    className="relative z-10 w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] object-cover rounded-full shadow-2xl border-4 border-white dark:border-gray-800"
                  />
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-10 -right-10 bg-blue-500 text-white p-3 rounded-full shadow-lg"
                >
                  <Code className="w-6 h-6" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute bottom-10 -left-10 bg-purple-500 text-white p-3 rounded-full shadow-lg"
                >
                  <Palette className="w-6 h-6" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              <User className={`${language === 'ar' ? 'ml-3' : 'mr-3'} inline-block h-8 w-8 text-blue-600`} />
              {currentContent.sections.about.title}
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {currentContent.sections.about.subtitle}
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div variants={itemVariants}>
                <Card className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardHeader>
                    <CardTitle className="flex items-center text-2xl">
                      <GraduationCap className={`${language === 'ar' ? 'ml-3' : 'mr-3'} h-6 w-6 text-blue-600`} />
                      {currentContent.sections.about.education}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-white/70 dark:bg-slate-800/70 rounded-lg">
                      <h4 className="font-semibold text-lg">{currentContent.sections.about.degree}</h4>
                      <p className="text-gray-600 dark:text-gray-300">{currentContent.sections.about.university}</p>
                      <div className="flex items-center mt-2">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <p className="text-sm text-gray-500">{currentContent.sections.about.period}</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="p-4 bg-white/70 dark:bg-slate-800/70 rounded-lg">
                      <h4 className="font-semibold text-lg">{currentContent.sections.about.role}</h4>
                      <p className="text-gray-600 dark:text-gray-300">{currentContent.sections.about.specialization}</p>
                      <div className="flex items-center mt-2">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <p className="text-sm text-gray-500">{currentContent.sections.about.workPeriod}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardContent>
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <User className="w-5 h-5 mr-2 text-purple-600" />
                      {currentContent.sections.about.personalInfo}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                      {currentContent.sections.about.bio1}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {currentContent.sections.about.bio2}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                    <CardContent>
                      <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                    
                      <div className="text-sm opacity-90">{currentContent.sections.about.projectsCount}</div>
                    </CardContent>
                  </Card>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                    <CardContent>
                      <Award className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-3xl font-bold">5+</div>
                      <div className="text-sm opacity-90">{currentContent.sections.about.certificatesCount}</div>
                    </CardContent>
                  </Card>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <CardContent>
                      <Zap className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-3xl font-bold">2+</div>
                      <div className="text-sm opacity-90">{currentContent.sections.about.yearsExperience}</div>
                    </CardContent>
                  </Card>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-pink-500 to-pink-600 text-white">
                    <CardContent>
                      <Heart className="w-8 h-8 mx-auto mb-2" />
                      
                      <div className="text-sm opacity-90">{currentContent.sections.about.clientsSatisfied}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <Card className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
                  <CardContent>
                    <div className="flex items-center mb-4">
                      <MapPin className="w-5 h-5 mr-2 text-gray-600" />
                      <span className="font-semibold">{currentContent.sections.contact.location}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">القاهرة، مصر</p>
                    <div className="mt-4 flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                        {currentContent.sections.contact.availability}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              <Code className={`${language === 'ar' ? 'ml-3' : 'mr-3'} inline-block h-8 w-8 text-blue-600`} />
              {currentContent.sections.skills.title}
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {currentContent.sections.skills.subtitle}
            </motion.p>
          </motion.div>

          {/* Skills Categories */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {['frontend', 'backend', 'database', 'tools', 'design', 'soft'].map((category) => {
              const categorySkills = skills.filter(skill => skill.category === category)
              if (categorySkills.length === 0) return null

              return (
                <motion.div key={category} variants={itemVariants}>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                    {currentContent.sections.skills.categories[category]}
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categorySkills.map((skill, index) => {
                      const IconComponent = skill.icon
                      return (
                        <motion.div 
                          key={skill.name} 
                          variants={itemVariants}
                          whileHover={{ scale: 1.05, y: -5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                            <CardContent>
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                  <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg mr-3">
                                    <IconComponent className="w-5 h-5 text-white" />
                                  </div>
                                  <h3 className="font-semibold text-lg">{skill.name}</h3>
                                </div>
                                <Badge variant="outline" className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20">
                                  {skill.level}%
                                </Badge>
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>{currentContent.sections.skills.level}</span>
                                  <span className="font-semibold">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                                  <motion.div 
                                    className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              <Briefcase className={`${language === 'ar' ? 'ml-3' : 'mr-3'} inline-block h-8 w-8 text-blue-600`} />
              {currentContent.sections.projects.title}
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {currentContent.sections.projects.subtitle}
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div variants={itemVariants}>
              <Card className="p-12 text-center max-w-md hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardContent>
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <Plus className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
                    {currentContent.sections.projects.comingSoon}
                  </h3>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      disabled
                      className="border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors"
                    >
                      <Plus className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                      {currentContent.sections.projects.addProject}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              <Award className={`${language === 'ar' ? 'ml-3' : 'mr-3'} inline-block h-8 w-8 text-blue-600`} />
              {currentContent.sections.certificates.title}
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {currentContent.sections.certificates.subtitle}
            </motion.p>
          </motion.div>

          {/* Featured Certificates */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              {currentContent.sections.projects.featured}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.filter(cert => cert.featured).map((certificate, index) => (
                <motion.div 
                  key={certificate.credentialId} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{certificate.title}</CardTitle>
                          <CardDescription className="text-blue-600 dark:text-blue-400 font-medium">
                            {certificate.issuer}
                          </CardDescription>
                        </div>
                        {certificate.verified && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                            <Star className="w-3 h-3 mr-1" />
                            {currentContent.sections.certificates.verified}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{currentContent.sections.certificates.issueDate} {certificate.date}</span>
                        </div>
                        <div className="flex items-center">
                          <Award className="w-4 h-4 mr-2" />
                          <span>{currentContent.sections.certificates.credentialId} {certificate.credentialId}</span>
                        </div>
                      </div>
                      <motion.div className="mt-4" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full border-2 hover:border-blue-500 transition-colors"
                        >
                          <Eye className={`${language === 'ar' ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                          {currentContent.sections.certificates.viewCredential}
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All Certificates */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-blue-500 transition-colors"
                >
                  {currentContent.sections.projects.viewAll}
                  <ArrowRight className={`${language === 'ar' ? 'mr-2' : 'ml-2'} h-4 w-4`} />
                </Button>
              </motion.div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {certificates.filter(cert => !cert.featured).map((certificate, index) => (
                <motion.div 
                  key={certificate.credentialId} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-4 hover:shadow-lg transition-all duration-300 border-0 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
                    <CardContent>
                      <h4 className="font-semibold text-sm mb-1">{certificate.title}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{certificate.issuer}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{certificate.date}</span>
                        {certificate.verified && (
                          <Star className="w-3 h-3 text-green-500" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              <Mail className={`${language === 'ar' ? 'ml-3' : 'mr-3'} inline-block h-8 w-8 text-blue-600`} />
              {currentContent.sections.contact.title}
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {currentContent.sections.contact.subtitle}
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:text-blue-700 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.email}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 break-all mb-4">
                    abdosaidedle@gmail.com
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-blue-500 transition-colors"
                      onClick={() => window.open('mailto:abdosaidedle@gmail.com')}
                    >
                      {currentContent.buttons.sendMessage}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Phone className="w-12 h-12 text-green-600 mx-auto mb-4 group-hover:text-green-700 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.phone}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    01050107762
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-green-500 transition-colors"
                      onClick={() => window.open('tel:01050107762')}
                    >
                      {currentContent.buttons.call}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Github className="w-12 h-12 text-gray-800 dark:text-gray-200 mx-auto mb-4 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.github}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    github.com/abdosaidedle-pixel
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-gray-500 transition-colors"
                      onClick={() => window.open('https://github.com/abdosaidedle-pixel', '_blank')}
                    >
                      <ExternalLink className={`${language === 'ar' ? 'ml-1' : 'mr-1'} w-4 h-4`} />
                      {currentContent.buttons.visit}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Linkedin className="w-12 h-12 text-blue-700 mx-auto mb-4 group-hover:text-blue-800 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.linkedin}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    linkedin.com/in/abdo-said-edle-201509378
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-blue-500 transition-colors"
                      onClick={() => window.open('https://www.linkedin.com/in/abdo-said-edle-201509378', '_blank')}
                    >
                      <ExternalLink className={`${language === 'ar' ? 'ml-1' : 'mr-1'} w-4 h-4`} />
                      {currentContent.buttons.connect}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Instagram className="w-12 h-12 text-pink-600 mx-auto mb-4 group-hover:text-pink-700 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.instagram}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    @abdo_said_abdelphatah
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-pink-500 transition-colors"
                      onClick={() => window.open('https://www.instagram.com/abdo_said_abdelphatah/', '_blank')}
                    >
                      <ExternalLink className={`${language === 'ar' ? 'ml-1' : 'mr-1'} w-4 h-4`} />
                      {currentContent.buttons.visit}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 group">
                <CardContent>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Facebook className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:text-blue-700 transition-colors" />
                  </motion.div>
                  <h3 className="font-semibold mb-2">{currentContent.sections.contact.facebook}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    Abdo Siad
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-2 hover:border-blue-500 transition-colors"
                      onClick={() => window.open('https://www.facebook.com/abdo.siad.3388?locale=ar_AR', '_blank')}
                    >
                      <ExternalLink className={`${language === 'ar' ? 'ml-1' : 'mr-1'} w-4 h-4`} />
                      {currentContent.buttons.visit}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-black dark:from-slate-950 dark:via-slate-900 dark:to-black text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-pink-900/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {currentContent.name}
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                {currentContent.footer.description}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex justify-center space-x-6 rtl:space-x-reverse mb-8"
            >
              {[
                { icon: Github, url: 'https://github.com/abdosaidedle-pixel', color: 'hover:text-gray-300' },
                { icon: Linkedin, url: 'https://www.linkedin.com/in/abdo-said-edle-201509378', color: 'hover:text-blue-400' },
                { icon: Instagram, url: 'https://www.instagram.com/abdo_said_abdelphatah/', color: 'hover:text-pink-400' },
                { icon: Facebook, url: 'https://www.facebook.com/abdo.siad.3388?locale=ar_AR', color: 'hover:text-blue-400' },
                { icon: Mail, url: 'mailto:abdosaidedle@gmail.com', color: 'hover:text-green-400' }
              ].map((social, index) => {
                const IconComponent = social.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => window.open(social.url, '_blank')}
                      className={`text-gray-400 ${social.color} transition-all duration-300 p-3`}
                    >
                      <IconComponent className="h-6 w-6" />
                    </Button>
                  </motion.div>
                )
              })}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="border-t border-gray-800 pt-8"
            >
              <p className="text-gray-400 text-sm mb-2">
                {currentContent.footer.rights}
              </p>
              <p className="text-gray-500 text-xs">
                {currentContent.footer.builtWith}
              </p>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

