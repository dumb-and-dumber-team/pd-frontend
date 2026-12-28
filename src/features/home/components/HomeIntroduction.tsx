import Card from '@/features/common/components/Card'

const ANALYSIS_AREAS = ['전투', '성장', '생존', '시야', '팀 기여']

export default function HomeIntroduction() {
  return (
    <section aria-labelledby="home-introduction" className="mx-auto max-w-3xl">
      <Card>
        <h2 id="home-introduction" className="text-xl font-bold">당신의 플레이 성향은?</h2>
        <p className="mt-1 text-sm leading-relaxed break-keep text-muted">
          내 플레이 성향과 협곡 칭호, 나와 맞는 짝꿍을 발견해 보세요.
        </p>
        <div className="mt-5 border-t border-line pt-4">
          <h3 className="font-bold">다섯 가지 분석 영역에서 강점과 보완점을 확인해 보세요.</h3>
          <ul aria-label="분석 영역" className="mt-3 flex flex-wrap gap-2">
            {ANALYSIS_AREAS.map(area => (
              <li key={area} className="rounded-md bg-canvas px-3 py-1.5 font-semibold text-primary">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  )
}
