"use client";

import { Header } from "@/components/Header";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-14 sm:pt-16 lg:pt-20 px-4 sm:px-0">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              안녕하세요, <br className="sm:hidden" />
              <span className="text-green-500">박재홍</span>입니다
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed font-medium">
              Modern, User-Centered Web Experiences
            </p>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
              사용자 중심의 현대적인 웹 경험을 만드는 웹 플래너 & 개발자입니다
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 touch-manipulation min-h-[48px]"
              >
                프로젝트 보기
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-colors touch-manipulation min-h-[48px]"
              >
                연락하기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 sm:mb-8">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6 text-left order-2 md:order-1">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  안녕하세요! 사용자 경험을 최우선으로 생각하는 웹 개발자 <span className="text-green-500 font-semibold">박재홍</span>입니다.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  현대적이고 직관적인 웹 인터페이스를 통해 사용자와 기술을 연결하는 것이 저의 목표입니다. 
                  새로운 기술을 배우고 적용하는 것을 즐기며, 항상 더 나은 사용자 경험을 만들기 위해 노력합니다.
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-3 pt-2 sm:pt-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    현재 프리랜서로 활동 중
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    새로운 기회 모색 중
                  </div>
                </div>
                <button className="mt-4 sm:mt-6 px-6 py-3 border-2 border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors touch-manipulation min-h-[48px] w-full sm:w-auto">
                  이력서 다운로드
                </button>
              </div>
              <div className="flex justify-center order-1 md:order-2 mb-4 md:mb-0">
                <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-muted rounded-full flex items-center justify-center">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-muted-foreground">PJH</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 sm:py-16 lg:py-24">
        <div className="container px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 lg:mb-8">
                Skills
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                다양한 기술 스택을 활용하여 현대적이고 효율적인 웹 솔루션을 제공합니다
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[
                { category: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"] },
                { category: "Backend", skills: ["Node.js", "Express", "NestJS", "Python", "PostgreSQL"] },
                { category: "Tools & Others", skills: ["Git", "Docker", "AWS", "Figma", "Vercel"] }
              ].map((category, index) => (
                <div key={index} className="bg-muted/50 p-6 sm:p-8 rounded-xl border border-border hover:border-primary/20 transition-colors">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">{category.category}</h3>
                  <div className="space-y-3 sm:space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-muted-foreground font-medium">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 lg:mb-8">
                Projects
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                다양한 프로젝트를 통해 쌓은 경험과 기술력을 확인해보세요
              </p>
            </div>
            
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: "E-Commerce Platform",
                  description: "현대적인 UI/UX를 적용한 전자상거래 플랫폼",
                  tags: ["React", "Next.js", "Stripe", "PostgreSQL"],
                  status: "완료"
                },
                {
                  title: "Task Management App",
                  description: "팀 협업을 위한 직관적인 작업 관리 도구",
                  tags: ["Vue.js", "Node.js", "MongoDB", "Socket.io"],
                  status: "진행중"
                },
                {
                  title: "Portfolio Website",
                  description: "반응형 개인 포트폴리오 웹사이트",
                  tags: ["Next.js", "TypeScript", "Tailwind CSS"],
                  status: "완료"
                }
              ].map((project, index) => (
                <div key={index} className="bg-background p-6 sm:p-8 rounded-xl border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg group">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      project.status === '완료' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button className="flex-1 py-3 text-sm font-medium border-2 border-border text-foreground rounded-lg hover:bg-muted transition-colors touch-manipulation min-h-[44px]">
                      자세히 보기
                    </button>
                    <button className="flex-1 py-3 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors touch-manipulation min-h-[44px]">
                      라이브 데모
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-16 lg:py-24">
        <div className="container px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 lg:mb-8">
                Experience
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                지금까지의 경력과 주요 성과들을 소개합니다
              </p>
            </div>
            
            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  period: "2023.03 - 현재",
                  company: "프리랜서",
                  position: "웹 개발자",
                  description: "다양한 클라이언트와 함께 웹 프로젝트를 진행하며, 현대적인 기술 스택을 활용한 솔루션을 제공하고 있습니다.",
                  achievements: [
                    "10+ 개의 웹사이트 구축 및 배포",
                    "클라이언트 만족도 95% 이상 달성",
                    "반응형 웹 디자인 전문화"
                  ]
                },
                {
                  period: "2021.06 - 2023.02",
                  company: "테크스타트업",
                  position: "프론트엔드 개발자",
                  description: "스타트업 환경에서 빠른 개발과 사용자 경험 개선에 집중하며, 다양한 프로젝트를 리드했습니다.",
                  achievements: [
                    "사용자 인터페이스 개선으로 사용자 만족도 30% 향상",
                    "페이지 로딩 속도 50% 개선",
                    "모바일 최적화 작업 완료"
                  ]
                },
                {
                  period: "2020.09 - 2021.05",
                  company: "웹 에이전시",
                  position: "주니어 개발자",
                  description: "웹 개발의 기초를 다지며, 다양한 클라이언트 프로젝트를 통해 실무 경험을 쌓았습니다.",
                  achievements: [
                    "HTML/CSS/JavaScript 기초 역량 강화",
                    "5+ 개의 기업 웹사이트 개발 참여",
                    "크로스 브라우저 호환성 확보"
                  ]
                }
              ].map((exp, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  <div className="flex-shrink-0 sm:w-32 sm:text-right">
                    <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full sm:bg-transparent sm:px-0 sm:py-0 sm:text-muted-foreground sm:font-medium">{exp.period}</span>
                  </div>
                  <div className="hidden sm:flex flex-shrink-0 w-px bg-border relative">
                    <div className="absolute -left-2 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                  </div>
                  <div className="flex-1 pb-6 sm:pb-8">
                    <div className="mb-3 sm:mb-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground">{exp.company}</h3>
                      <p className="text-primary font-medium text-sm sm:text-base">{exp.position}</p>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          {achievement}
          </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-24 bg-muted/30">
        <div className="container px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 lg:mb-8">
                Contact
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                새로운 프로젝트나 협업 기회에 대해 언제든 연락주세요
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              {/* 연락처 정보 */}
              <div className="space-y-6 sm:space-y-8 order-2 md:order-1">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">연락처 정보</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">이메일</p>
                        <p className="text-muted-foreground">works.jhpark@gmail.com</p>
                        <p className="text-muted-foreground">jh.park@fatimahosp.co.kr</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">GitHub</p>
                        <p className="text-muted-foreground">github.com/parkjaehong</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">LinkedIn</p>
                        <p className="text-muted-foreground">linkedin.com/in/parkjaehong</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 문의 폼 */}
              <div className="bg-background p-6 sm:p-8 rounded-xl border border-border order-1 md:order-2">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">문의하기</h3>
                <form className="space-y-4 sm:space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      이름
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border-2 border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base min-h-[48px]"
                      placeholder="이름을 입력해주세요"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      이메일
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border-2 border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base min-h-[48px]"
                      placeholder="이메일을 입력해주세요"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      메시지
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none text-base min-h-[120px]"
                      placeholder="메시지를 입력해주세요"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors touch-manipulation min-h-[52px] text-base"
                  >
                    메시지 보내기
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t border-border">
        <div className="container px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm sm:text-base text-muted-foreground">
                © 2024 박재홍. All rights reserved.
              </p>
        </div>
            <div className="flex gap-4 sm:gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 -m-2 touch-manipulation">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 -m-2 touch-manipulation">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
