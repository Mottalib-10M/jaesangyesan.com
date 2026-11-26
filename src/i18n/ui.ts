import type { Locale } from './routes';
const ko = {
  updatedOn: '업데이트', editorialPolicy: '편집 원칙', contactLabel: '문의', reviewedBy: '검토',
  skipToContent: '본문으로 건너뛰기', mainNav: '주 메뉴', breadcrumbLabel: '현재 위치', breadcrumbHome: '처음', menuOpen: '메뉴 열기',
  faqTitle: '자주 묻는 질문', relatedCalculators: '함께 보면 좋은 계산기', sourcesTitle: '출처', writtenBy: '작성',
  asOf: '기준 연도', lastUpdated: '법령 확인일', footerValidated: '출처: 국가법령정보센터(law.go.kr)의 법령 원문과 법원·양육비이행관리원 공개 자료. 페이지마다 링크와 확인 날짜를 밝힙니다', footerBrowser: '회원가입 없음 · 이름·연락처를 묻지 않음 · 계산은 브라우저 안에서만 · 무료',
  footerDisclaimer: '라디프 파트너스(Radif Partners)가 운영하는 독립 사이트입니다. 국세청·지방자치단체·법원이 아니며 세무사·변호사 사무소도 아닙니다. 전문가를 소개하지 않고 연락처를 넘기지 않으며 수수료를 받지 않습니다. 계산 결과는 시행 중인 법령에 따른 참고용 추정이며 세무·법률 자문이 아닙니다. 실제 세액과 기한은 세무서·구청의 고지와 법원의 결정이 기준입니다.', footerPopular: '', notFound: '이 페이지는 없습니다.',
  readMore: '더 읽기',
};
const en: typeof ko = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Rules for', lastUpdated: 'statutes checked on', footerValidated: 'Sources: statutes on Korea’s National Law Information Center (law.go.kr) and figures published by the courts and the Child Support Agency, linked and dated on every page', footerBrowser: 'No account · no name or phone number asked · the calculation stays in your browser · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not the National Tax Service, a local government or a court, and not a tax or law firm: we refer no one, pass on no contact details and take no commission. Results are estimates under the statutes in force, not tax or legal advice; the amounts and deadlines that count are those on the tax bill or in the court’s decision.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : ko; }
