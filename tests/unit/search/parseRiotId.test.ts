import { parseRiotId } from '@/features/search/utils/parseRiotId'

test.each([
  ['Player#KR1', 'Player', 'KR1'],
  ['  테스트  유저 # kR1  ', '테스트  유저', 'kR1'],
  ['Player#Test#KR1', 'Player#Test', 'KR1'],
])('%s에서 마지막 # 기준으로 이름과 태그를 추출한다', (value, gameName, tagLine) => {
  expect(parseRiotId(value)).toEqual({ gameName, tagLine })
})

test.each(['', '  ', 'Player', '#', '#KR1', 'Player#', '  #KR1', 'Player#  ', 'a#b#'])(
  '필수 값이나 구분자가 빠진 입력 "%s"를 거부한다',
  value => expect(parseRiotId(value)).toBeNull(),
)
