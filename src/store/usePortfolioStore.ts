import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Campaign {
  id: string;
  title: string;
  summary: string;
  background: string;
  problem: string;
  strategy: string;
  whatIDid: string;
  mediaMix: string;
  kpis: { label: string; value: string }[];
  insights: string;
  images: string[];
  link?: string;
}

interface PortfolioData {
  navName: string;
  navLabel: string;
  
  hero: {
    title: string;
    sub: string;
    stats: { label: string; value: string; unit: string }[];
  };

  sections: {
    id: string;
    type: 'experience' | 'identity' | 'campaigns' | 'tools' | 'contact' | 'text-block' | 'kpi-grid' | 'skills-tools';
    title: string;
    content: any;
  }[];

  contact: {
    title: string;
    sub: string;
    name: string;
    phone: string;
    email: string;
  };
  sidebar: {
    showSkills: boolean;
    skillsTitle: string;
    skills: { id: string; label: string; value: number }[];
    showStatus: boolean;
    statusTitle: string;
    statusText: string;
    version: string;
    links?: { id: string; label: string; url: string }[];
    showLinks?: boolean;
  };
}

interface PortfolioStore {
  data: PortfolioData;
  isEditMode: boolean;
  setEditMode: (mode: boolean) => void;
  updateData: (updates: Partial<PortfolioData>) => void;
  updateSection: (id: string, content: any) => void;
  addSection: (type: PortfolioData['sections'][0]['type'], index: number) => void;
  removeSection: (id: string) => void;
  duplicateSection: (id: string) => void;
  moveSection: (id: string, direction: 'up' | 'down') => void;
}

export const initialData: PortfolioData = {
  navName: "Joy Kang",
  navLabel: "Performance Marketer",
  
  hero: {
    title: "성과를 설계하는 마케터",
    sub: "AI 기반 데이터 분석과 실행 최적화를 통해 성과를 극대화합니다.",
    stats: [
      { label: "월 광고 운영", value: "40억+", unit: "KRW" },
      { label: "CVR 상승", value: "2.4", unit: "배" },
      { label: "구매 증가", value: "72", unit: "%" },
      { label: "ROAS 개선", value: "650", unit: "%p" },
    ]
  },

  sections: [
    {
      id: 'experience',
      type: 'experience',
      title: "회사 경력",
      content: [
        {
          id: 'exp1',
          company: "주식회사 애드이피션시",
          role: "퍼포먼스 마케터 / AE",
          period: "2025.07 - 현재",
          desc: "데이터로 증명한 성과들:\n- 메인 PM으로서 월 40억 규모 캠페인 총괄\n- 신규 광고 구조 제안을 통한 CVR 상승 및 구매 증가\n- ROAS 개선 및 입찰 전략 최적화",
          keywords: ["메인 PM", "CVR 상승", "구매 증가", "ROAS 개선"]
        },
        {
          id: 'exp2',
          company: "(주)이엠넷",
          role: "퍼포먼스 마케터 / AE",
          period: "2024.03 - 2025.07",
          desc: "주요 성과 및 업무:\n- 네이버 / 구글 / 카카오 SA 운영 (월 1천~1억)\n- DA 매체 운영 (GDN, 크리테오, 모비온 등)\n- GA / GTM 기반 유저 행동 분석\n- 앱 전환 캠페인 운영 (Airbridge 활용)",
          keywords: ["네이버 SA", "구글 SA", "카카오 SA", "DA 광고", "앱 캠페인", "Airbridge", "GA/GTM"]
        }
      ]
    },
    {
      id: 'activities',
      type: 'identity',
      title: "그 외 활동",
      content: [
        { title: "🏢 인턴십", desc: "핌아시아 전략마케팅팀 인턴 (2023.11 ~ 2024.02)\n- 떠리몰 매출 분석 / 소비자 인사이트 분석 / 타켓 제품 선정 / 콘텐츠 제작\n\n링커리어 인턴 (2022.09 ~ 2022.12)\n- SNS 채널 운영 / 콘텐츠 제작 / BtoC 마케팅" },
        { title: "⭐ 서포터즈", desc: "하이트진로 서포터즈 (2020.03 ~ 2021.02)\n- 최우수 선정 / 홍보 영상 및 포스터 제작 / 최우수 서포터즈 선정" },
        { title: "👥 학생회", desc: "학생회 활동 (2019.09 ~ 2023.02)\n- 행사 기획 / 예산 관리 / 홍보 및 마케팅 총괄" }
      ]
    },
    {
      id: 'education',
      type: 'identity',
      title: "학력 및 자격",
      content: [
        { title: "🎓 학력", desc: "한양대학교 ERICA (졸업)\n매향여자정보고등학교 (졸업)" },
        { title: "📜 자격증", desc: "Google Analytics Certification (Google)\nERP 인사정보관리사 2급\nITQ 정보기술자격\n자동차운전면허 2종 (4+ 보유 자격증)" },
        { title: "🇺🇸 어학", desc: "TOEIC Speaking IM3" }
      ]
    },
    {
      id: 'identity',
      type: 'identity',
      title: "핵심 역량",
      content: [
        { title: "📈 월 광고 운영", desc: "대형 광고주 전사 광고 전략 수립 및 리포트 총괄" },
        { title: "⚡ CVR 상승", desc: "신규 광고 구조 제안을 통한 전환율 최적화 극대화" },
        { title: "📊 구매 증가", desc: "RFM 코호트 분석 기반 세그먼트 운영 및 구매 증대" },
        { title: "🎯 ROAS 개선", desc: "효율 저하 매체 최적화 및 입찰 전략 고도화" }
      ]
    },
    {
      id: 'skills-tools',
      type: 'skills-tools',
      title: "매체 & 도구",
      content: {
        activeTab: 'media',
        media: [
          { icon: 'M', name: 'Meta Ads', color: 'indigo' },
          { icon: 'G', name: 'Google Ads', color: 'sky' },
          { icon: 'N', name: 'Naver Ads', color: 'green' },
          { icon: 'K', name: 'Kakao Ads', color: 'yellow' },
          { icon: 'AP', name: 'Appier', color: 'emerald' },
          { icon: 'CR', name: 'Criteo', color: 'orange' },
          { icon: 'MO', name: 'Mobon', color: 'purple' },
          { icon: 'NEW', name: 'Remerge', color: 'blue' },
          { icon: 'NEW', name: 'Rtb house', color: 'blue' },
          { icon: 'NEW', name: 'Moloco', color: 'blue' }
        ],
        tools: [
          { icon: 'GA', name: 'GA4', color: 'orange' },
          { icon: 'GT', name: 'GTM', color: 'sky' },
          { icon: 'LS', name: 'Looker Studio', color: 'blue' },
          { icon: 'EX', name: 'Excel', color: 'green' },
          { icon: 'AS', name: 'App Script', color: 'slate' },
          { icon: 'GS', name: 'Google AI Studio', color: 'indigo' },
          { icon: 'MS', name: 'MS Office', color: 'red' },
          { icon: 'NEW', name: 'Google works', color: 'sky' },
          { icon: 'NEW', name: 'Figma', color: 'pink' }
        ],
        stats: [
          { label: "운영 매체", value: "12종" },
          { label: "활용 툴", value: "11종" },
          { label: "총 역량", value: "23" }
        ]
      }
    },
    {
      id: 'campaigns',
      type: 'campaigns',
      title: "핵심 성과",
      content: [
        {
          id: 'proj1',
          title: "ROAS 650%p 개선 프로젝트",
          summary: "대형 광고주 월 40억 규모 캠페인의 낮은 효율성을 데이터 기반 세그먼트 운영으로 해결",
          background: "기존 매체 효율 정체 및 유저 획득 비용 상승",
          problem: "대형 광고주 월 40억 규모 캠페인의 광고 효율 정체",
          strategy: "RFM 코호트 분석 기반 세그먼트 운영 및 타겟팅 정교화",
          whatIDid: "유저 행동 데이터 분석, 세그먼트별 소재 매칭, 실시간 성과 트래킹 시스템 구축",
          mediaMix: "Meta, Google PMax, Kakao, Naver SA",
          kpis: [
            { label: "ROAS 개선", value: "+47%" },
            { label: "CTR 상승", value: "+66%" },
            { label: "CVR 개선", value: "+55%" }
          ],
          insights: "데이터 기반 세그먼트 운영이 대규모 캠페인의 효율 저하를 해결하는 핵심임을 증명",
          images: []
        },
        {
          id: 'proj2',
          title: "AI 자동화로 월 20시간 절감",
          summary: "수동 리포트 작성 프로세스를 AI로 자동화하여 업무 생산성 95% 향상",
          background: "반복적인 수동 데이터 취합으로 인한 리소스 낭비",
          problem: "수동 리포트 작성에만 월 30시간 소요",
          strategy: "생성형 AI 기반 자동화 프로그램 및 시트 연동 시스템 개발",
          whatIDid: "3시간 → 10분으로 단축 / Python 및 App Script를 활용한 데이터 파이프라인 구축",
          mediaMix: "Workflow Automation Tooling",
          kpis: [
            { label: "CPE", value: "절감" },
            { label: "유저 품질", value: "향상" },
            { label: "RFM 운영", value: "구축" }
          ],
          insights: "AI 기술을 실무 워크플로우에 직접 결합하여 전략 수립을 위한 리소스를 확보함",
          images: []
        },
        {
          id: 'proj3',
          title: "멀티채널 통합 운영",
          summary: "분산된 채널의 효율을 통합 관리하여 광고주 만족도 및 성과 극대화",
          background: "채널별 분절된 운영으로 인한 전체 효율 최적화 난점",
          problem: "분산된 광고 채널 관리의 비효율성 및 데이터 파편화",
          strategy: "네이버/구글/카카오 SA 통합 운영 전략 수립",
          whatIDid: "월 1천만 ~ 1억 규모 광고주 관리 / 성과 리포트 및 제안서 제작",
          mediaMix: "Search Ads, Display Ads, Video Ads",
          kpis: [
            { label: "업무 단축", value: "3h→10m" },
            { label: "월 절감", value: "20h+" },
            { label: "자동화", value: "구축 완료" }
          ],
          insights: "채널 간 시너지를 고려한 통합 운영이 단일 매체 최적화보다 더 높은 전체 성과를 이끌어냄",
          images: []
        }
      ]
    }
  ],

  contact: {
    title: "연락하기",
    sub: "함께 성장할 기회를 찾고 있습니다",
    name: "강수인",
    phone: "010-8237-4900",
    email: "Joykang.kr@gmail.com"
  },
  sidebar: {
    showSkills: true,
    skillsTitle: "Performance Matrix",
    skills: [
      { id: 's1', label: 'Creative Strategy', value: 94 },
      { id: 's2', label: 'Data Architecture', value: 88 },
      { id: 's3', label: 'Automation', value: 97 },
    ],
    showStatus: true,
    statusTitle: "Service Availability",
    statusText: "OPEN FOR INVOLVEMENT",
    version: "v2.2.0 - PRM WORKSPACE"
  }
};

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set) => ({
      data: initialData,
      isEditMode: false,
      setEditMode: (mode) => set({ isEditMode: mode }),
      updateData: (updates) => set((state) => ({ 
        data: { ...state.data, ...updates } 
      })),
      updateSection: (id, content) => set((state) => ({
        data: {
          ...state.data,
          sections: state.data.sections.map(s => s.id === id ? { ...s, content } : s)
        }
      })),
      addSection: (type, index) => set((state) => {
        let content: any = "";
        if (type === 'experience') content = [{ id: Math.random().toString(), company: "Company", role: "Role", period: "Period", desc: "Experience description", keywords: ["Tag"] }];
        if (type === 'campaigns') content = [{ 
          id: Math.random().toString(), 
          title: "New Campaign", 
          summary: "Summary of strategy", 
          background: "Context", 
          problem: "Problem to solve", 
          strategy: "Our approach", 
          whatIDid: "My contribution", 
          mediaMix: "Channels used", 
          kpis: [{ label: "ROAS", value: "+0%" }], 
          insights: "Key insight", 
          images: [] 
        }];
        if (type === 'skills-tools') content = {
          activeTab: 'media',
          media: [{ icon: 'NEW', name: 'New Media', color: 'indigo' }],
          tools: [{ icon: 'NEW', name: 'New Tool', color: 'sky' }],
          stats: [
            { label: "운영 매체", value: "0" },
            { label: "활용 툴", value: "0" },
            { label: "총 역량", value: "0" }
          ]
        };
        if (type === 'identity') content = [{ title: "새로운 가치", desc: "상세 내용을 입력하세요." }];
        if (type === 'tools') content = ["새로운 툴"];
        if (type === 'kpi-grid') content = [{ label: "성과지표", value: "0%" }];
        
        const newSection = {
          id: Math.random().toString(36).substr(2, 9),
          type,
          title: type.toUpperCase().replace('-', ' '),
          content
        };
        const newSections = [...state.data.sections];
        newSections.splice(index, 0, newSection as any);
        return { data: { ...state.data, sections: newSections } };
      }),
      removeSection: (id) => set((state) => ({
        data: {
          ...state.data,
          sections: state.data.sections.filter(s => s.id !== id)
        }
      })),
      duplicateSection: (id) => set((state) => {
        const section = state.data.sections.find(s => s.id === id);
        if (!section) return state;
        const newSection = { ...section, id: Math.random().toString(36).substr(2, 9) };
        const index = state.data.sections.findIndex(s => s.id === id);
        const newSections = [...state.data.sections];
        newSections.splice(index + 1, 0, newSection);
        return { data: { ...state.data, sections: newSections } };
      }),
      moveSection: (id, direction) => set((state) => {
        const index = state.data.sections.findIndex(s => s.id === id);
        if (index === -1) return state;
        if (direction === 'up' && index === 0) return state;
        if (direction === 'down' && index === state.data.sections.length - 1) return state;
        
        const newSections = [...state.data.sections];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
        
        return { data: { ...state.data, sections: newSections } };
      }),
    }),
    {
      name: 'joy-kang-portfolio-workspace-v1',
    }
  )
);
