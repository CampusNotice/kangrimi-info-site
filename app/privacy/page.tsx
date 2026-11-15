import type { Metadata } from "next";

export const metadata: Metadata = { title: "개인정보 처리방침 | 강림이" };

export default function PrivacyPage() {
  return (
    <article className="prose-custom">
      <h1>개인정보 처리방침</h1>
      <p className="text-sm text-gray-400 mb-8">
        공고일: 2026년 11월 15일 &nbsp;·&nbsp; 시행일: 2026년 11월 22일
      </p>

      <p>
        <strong>강림이</strong>(이하 "서비스")는 「개인정보 보호법」 등 관련
        법령을 준수하며 이용자의 개인정보를 보호하기 위해 다음과 같이
        개인정보처리방침을 공개합니다.
      </p>

      <h2>1. 수집하는 개인정보 항목</h2>
      <p>
        서비스는 회원가입 없이 이용 가능하며, 서비스 제공 과정에서 아래 정보를
        수집할 수 있습니다.
      </p>

      <h3>1-1. 서버에 저장되는 정보</h3>

      <p>
        <strong>(1) 푸시 알림 관련 정보 (선택)</strong>
      </p>
      <ul>
        <li>
          <strong>Expo Push Token</strong>: 푸시 알림 수신을 위해 기기에서
          발급되는 고유 식별값
        </li>
        <li>
          <strong>알림 구독 카테고리</strong>: 이용자가 선택한 공지 카테고리
          정보 (예: 학사, 장학, 취창업, 학과 등)
        </li>
        <li>
          <strong>알림 발송 이력</strong>: 중복 발송 방지를 위해 기록하는 발송
          공지 및 발송 일시
        </li>
      </ul>

      <p>
        <strong>(2) 피드백 정보 (선택)</strong>
      </p>
      <ul>
        <li>
          <strong>피드백 내용</strong>: 이용자가 자발적으로 제출한 피드백 제목
          및 내용
        </li>
        <li>제출 일시</li>
      </ul>
      <p>
        ※ 피드백은 기기나 연락처와 연결되지 않습니다. 피드백 내용에 이름,
        연락처 등 개인정보를 적지 않도록 주의해 주세요.
      </p>

      <p>
        <strong>(3) 자동 수집 정보 (서비스 운영/보안 목적)</strong>
      </p>
      <ul>
        <li>접속 로그 (IP 주소, 접속 일시, 요청 경로)</li>
        <li>오류 기록 (비정상 이용 방지 및 장애 대응 목적)</li>
      </ul>

      <h3>1-2. 기기에만 저장되는 정보 (서버 전송 없음)</h3>
      <p>
        다음 정보는 <strong>기기에만 저장되며 서버로 전송되지 않습니다</strong>:
      </p>
      <ul>
        <li>선택한 학과 정보</li>
        <li>북마크한 공지 목록</li>
        <li>읽은 공지 표시 기록</li>
        <li>최근 검색어 목록</li>
        <li>다크 모드 등 앱 설정</li>
      </ul>
      <p>※ 기기 저장 정보는 앱 삭제 시 모두 자동 삭제됩니다.</p>

      <h3>1-3. 수집하지 않는 정보</h3>
      <p>
        서비스는 원칙적으로{" "}
        <strong>이름, 이메일, 학번, 전화번호, 주민등록번호, 위치정보</strong>{" "}
        등 이용자를 직접 식별할 수 있는 정보 및 민감정보는{" "}
        <strong>수집하지 않습니다</strong>.
      </p>

      <h3>1-4. 앱 접근 권한</h3>
      <p>서비스는 기능 제공을 위해 아래 접근 권한을 요청합니다.</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>권한</th>
              <th>구분</th>
              <th>이용 목적</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>알림</td>
              <td>선택</td>
              <td>새 공지 푸시 알림 수신</td>
            </tr>
            <tr>
              <td>사진(갤러리 저장)</td>
              <td>선택</td>
              <td>공지 이미지를 기기 갤러리에 저장 (저장할 때만 요청)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        ※ 선택 권한은 허용하지 않아도 해당 기능을 제외한 서비스를 이용할 수
        있으며, 기기 설정에서 언제든지 변경할 수 있습니다.
      </p>

      <h2>2. 개인정보 수집 방법</h2>
      <ul>
        <li>
          이용자가 앱에서 <strong>푸시 알림 허용</strong> 및 알림 카테고리를
          선택하는 과정에서 수집
        </li>
        <li>
          이용자가 <strong>피드백을 제출</strong>하는 과정에서 수집
        </li>
        <li>
          서비스 이용 과정에서 <strong>자동으로 생성·수집</strong> (접속 로그,
          오류 기록 등)
        </li>
      </ul>

      <h2>3. 개인정보 이용 목적</h2>
      <p>수집한 정보는 다음 목적에 한해 이용합니다:</p>

      <p>
        <strong>(1) 푸시 알림 서비스 제공</strong>
      </p>
      <ul>
        <li>새로운 공지사항 푸시 알림 발송</li>
        <li>이용자가 선택한 카테고리 기반 맞춤형 알림 제공</li>
        <li>알림 구독 설정 관리 및 중복 발송 방지</li>
      </ul>

      <p>
        <strong>(2) 서비스 품질 개선</strong>
      </p>
      <ul>
        <li>이용자 피드백을 통한 앱 기능 개선 및 오류 수정</li>
        <li>서비스 운영, 보안, 장애 대응</li>
      </ul>

      <h2>4. 개인정보 보유 및 이용 기간</h2>

      <p>
        <strong>(1) Expo Push Token, 알림 구독 정보 및 발송 이력</strong>
      </p>
      <ul>
        <li>알림 발송 목적 달성 시까지 보유</li>
        <li>
          아래 사유 발생 시 지체 없이 삭제:
          <ul>
            <li>
              앱 삭제 등으로 토큰이 무효화되어 더 이상 사용 불가한 경우 (구독
              정보 및 발송 이력도 함께 삭제)
            </li>
            <li>이용자가 삭제를 요청한 경우</li>
            <li>서비스 운영상 불필요해진 경우</li>
          </ul>
        </li>
        <li>
          앱에서 알림 카테고리를 모두 해제하면 구독 정보는 즉시 삭제됩니다.
        </li>
      </ul>

      <p>
        <strong>(2) 피드백 정보</strong>
      </p>
      <ul>
        <li>
          검토 완료 후 <strong>1년간</strong> 보관 후 파기
        </li>
        <li>서비스 개선 참고 목적으로만 사용</li>
      </ul>

      <p>
        <strong>(3) 접속 로그 및 오류 기록</strong>
      </p>
      <ul>
        <li>
          보안 및 장애 대응 목적으로 <strong>3개월</strong> 보관 후 파기
        </li>
      </ul>

      <p>
        <strong>(4) 백업 데이터</strong>
      </p>
      <ul>
        <li>
          장애 복구 목적으로 생성한 백업은 <strong>최대 30일</strong> 보관 후
          자동 삭제
        </li>
      </ul>

      <p>
        <strong>(5) 법령에 따른 보관</strong>
      </p>
      <ul>
        <li>
          관계 법령에 따라 보관이 필요한 경우 해당 법령에서 정한 기간 동안 보관
        </li>
      </ul>

      <h2>5. 개인정보의 제3자 제공</h2>
      <p>
        서비스는 이용자의 개인정보를{" "}
        <strong>제3자에게 제공하지 않습니다</strong>.
      </p>
      <p>다만, 다음의 경우 예외로 합니다:</p>
      <ul>
        <li>이용자가 사전에 동의한 경우</li>
        <li>법령에 근거하거나 수사기관 등의 적법한 요청이 있는 경우</li>
      </ul>

      <h2>6. 개인정보 처리 위탁</h2>
      <p>
        서비스는 원활한 운영을 위해 아래와 같이 개인정보 처리업무를 위탁합니다.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>수탁자</th>
              <th>위탁 업무 내용</th>
              <th>보유 기간</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Oracle (Oracle Cloud Infrastructure)</td>
              <td>서버 호스팅, 데이터 보관 및 백업</td>
              <td>위탁 계약 종료 시까지</td>
            </tr>
            <tr>
              <td>Expo (650 Industries, Inc., 미국)</td>
              <td>푸시 알림 발송 중계</td>
              <td>알림 발송 완료 시까지</td>
            </tr>
            <tr>
              <td>Google LLC (미국)</td>
              <td>안드로이드 푸시 알림 전달 (Firebase Cloud Messaging)</td>
              <td>알림 전달 완료 시까지</td>
            </tr>
            <tr>
              <td>Apple Inc. (미국)</td>
              <td>iOS 푸시 알림 전달 (Apple Push Notification service)</td>
              <td>알림 전달 완료 시까지</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        ※ 위탁업무의 내용이나 수탁자가 변경될 경우, 지체 없이 본
        개인정보처리방침을 통해 공개합니다.
      </p>

      <h2>7. 개인정보의 국외 이전</h2>
      <h3>7-1. 국내 보관 정보</h3>
      <p>
        서비스의 주요 데이터와 백업은{" "}
        <strong>Oracle Cloud 춘천 리전(대한민국)</strong>에서 보관·처리됩니다.
      </p>

      <h3>7-2. 국외 이전 정보</h3>
      <p>푸시 알림 발송을 위해 다음 정보가 국외로 이전될 수 있습니다:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>이전되는 정보</th>
              <th>이전 국가</th>
              <th>이전 목적</th>
              <th>이전 일시</th>
              <th>보유 기간</th>
              <th>수신자</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Expo Push Token</td>
              <td>미국</td>
              <td>푸시 알림 발송</td>
              <td>알림 허용 시 및 알림 발송 시</td>
              <td>토큰 무효화 시까지</td>
              <td>650 Industries, Inc. (Expo)</td>
            </tr>
            <tr>
              <td>기기 푸시 토큰, 알림 내용 (공지 제목·링크)</td>
              <td>미국</td>
              <td>푸시 알림 전달</td>
              <td>알림 발송 시</td>
              <td>알림 전달 완료 시까지</td>
              <td>Google LLC (안드로이드), Apple Inc. (iOS)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        ※ 이전 방법: 알림 발송 시 네트워크를 통해 암호화 전송합니다. 상기 국외
        이전은 서비스 제공을 위한 필수적 처리이며, 이름·연락처 등 개인 식별
        정보는 포함되지 않습니다.
      </p>

      <h2>8. 이용자의 권리와 행사 방법</h2>
      <p>이용자는 언제든지 다음의 권리를 행사할 수 있습니다:</p>

      <p>
        <strong>(1) 앱 내에서 직접 관리 가능한 사항</strong>
      </p>
      <ul>
        <li>
          <strong>알림 구독 해제</strong>: 앱 &gt; 더보기 &gt; 알림 설정에서
          카테고리 선택 해제 후 「완료」
        </li>
        <li>
          <strong>북마크 삭제</strong>: 북마크 화면에서 개별 공지 삭제 (기기에만
          저장)
        </li>
        <li>
          <strong>푸시 알림 차단</strong>: 기기 설정에서 알림 권한 거부
        </li>
        <li>
          <strong>기기 저장 정보 삭제</strong>: 앱 삭제로 모든 로컬 데이터 자동
          삭제
        </li>
      </ul>

      <p>
        <strong>(2) 문의를 통한 권리 행사</strong>
      </p>
      <ul>
        <li>개인정보 열람, 정정, 삭제, 처리정지 요청 가능</li>
        <li>푸시 토큰 및 알림 관련 정보의 삭제 요청 가능</li>
        <li>요청 방법: 아래 연락처로 이메일 문의</li>
        <li>처리 기간: 관련 법령에 따라 지체 없이 처리 (10일 이내)</li>
      </ul>
      <p>
        ※ 서비스는 회원가입이 없으므로, 이용자 식별이 필요한 요청은 최소한의
        확인 절차가 있을 수 있습니다. 피드백은 기기와 연결되지 않으므로 제출
        일시·내용으로 확인합니다.
      </p>

      <h2>9. 개인정보 파기 절차 및 방법</h2>
      <h3>9-1. 파기 절차</h3>
      <p>수집·이용 목적 달성 후 또는 보유 기간 경과 시 지체 없이 파기합니다.</p>

      <h3>9-2. 파기 방법</h3>
      <ul>
        <li>
          <strong>전자적 파일</strong>: 복구 불가능한 방식으로 영구 삭제
        </li>
        <li>
          <strong>데이터베이스</strong>: 즉시 삭제 쿼리 실행으로 복원 불가능하게
          삭제
        </li>
      </ul>

      <h3>9-3. 자동 파기</h3>
      <ul>
        <li>
          <strong>유효하지 않은 푸시 토큰</strong>: 알림 발송 실패 시 구독 정보
          및 발송 이력과 함께 자동 삭제
        </li>
        <li>
          <strong>백업 데이터</strong>: 30일 경과 시 자동 삭제
        </li>
      </ul>

      <h2>10. 개인정보의 안전성 확보 조치</h2>
      <h3>10-1. 기술적 조치</h3>
      <ul>
        <li>
          <strong>전송 구간 암호화</strong>: HTTPS/TLS 적용으로 모든 통신 암호화
        </li>
        <li>
          <strong>최소 수집</strong>: 이름·연락처 등 식별 정보와 민감정보를
          수집하지 않음
        </li>
        <li>
          <strong>접근 통제</strong>: 관리 기능은 별도 인증키로 접근을 제한하고,
          개인정보 처리 시스템 접근 권한 최소화
        </li>
        <li>
          <strong>보안 업데이트</strong>: 정기적인 보안 패치 및 취약점 점검
        </li>
      </ul>

      <h3>10-2. 관리적 조치</h3>
      <ul>
        <li>
          <strong>접근 권한 관리</strong>: 개인정보 처리 담당자를 최소한으로
          제한
        </li>
        <li>
          <strong>정기 교육</strong>: 개인정보 보호 관련 내부 교육 실시
        </li>
      </ul>

      <h3>10-3. 물리적 조치</h3>
      <ul>
        <li>
          <strong>서버 보안</strong>: Oracle Cloud 등 보안이 검증된 클라우드
          서비스 이용
        </li>
      </ul>

      <h2>11. 개인정보 자동 수집 장치</h2>
      <p>
        서비스는 <strong>쿠키(Cookie)</strong> 등 개인정보 자동 수집 장치를
        사용하지 않습니다.
      </p>
      <p>
        다만, 서버 접속 과정에서 IP 주소 등 접속 로그가 자동으로 생성될 수
        있습니다.
      </p>

      <h2>12. 개인정보 보호책임자 및 문의처</h2>
      <p>
        개인정보 관련 문의, 불만 처리, 피해 구제 등을 위해 아래와 같이 개인정보
        보호책임자를 지정하고 있습니다.
      </p>

      <p>
        <strong>▶ 개인정보 보호책임자</strong>
      </p>
      <ul>
        <li>소속: 팀 원투쓰리 (강남대학교 컴퓨터공학부)</li>
        <li>팀원: 황호태, 신인규, 황주연</li>
        <li>
          문의 이메일:
          <ul>
            <li>
              <a href="mailto:hotae0321@naver.com">hotae0321@naver.com</a>
            </li>
            <li>
              <a href="mailto:inkyu102077@gmail.com">inkyu102077@gmail.com</a>
            </li>
          </ul>
        </li>
      </ul>

      <p>
        <strong>▶ 앱 내 문의</strong>
      </p>
      <ul>
        <li>앱 &gt; 더보기 &gt; 피드백 보내기</li>
      </ul>

      <p>
        <strong>▶ 개인정보 침해 신고 및 상담</strong>
      </p>
      <ul>
        <li>개인정보 침해신고센터: (국번없이) 118</li>
        <li>대검찰청 사이버범죄수사단: (국번없이) 1301</li>
        <li>경찰청 사이버안전국: (국번없이) 182</li>
      </ul>

      <h2>13. 개인정보 처리방침의 변경</h2>
      <p>
        이 개인정보 처리방침은 법령, 정책 또는 보안기술의 변경에 따라 내용이
        추가·삭제·수정될 수 있습니다.
      </p>
      <p>
        변경 사항이 있는 경우 <strong>앱 내 공지사항</strong> 또는{" "}
        <strong>서비스 홈페이지</strong>를 통해 변경 시행{" "}
        <strong>7일 전</strong>부터 공지합니다.
      </p>
      <p>
        다만, 이용자 권리의 중대한 변경이 있는 경우 <strong>30일 전</strong>부터
        공지합니다.
      </p>

      <h2>14. 고지의 의무</h2>
      <ul>
        <li>
          <strong>현재 버전</strong>: v1.11.0
        </li>
        <li>
          <strong>공고일자</strong>: 2026년 11월 15일
        </li>
        <li>
          <strong>시행일자</strong>: 2026년 11월 22일
        </li>
        <li>
          <strong>이전 버전</strong>: v1.7.0 (2026년 3월 1일 시행)
        </li>
      </ul>

      <hr />

      <h3>부칙 제1조 (시행일)</h3>
      <p>
        본 방침은 <strong>2026년 11월 22일</strong>부터 시행됩니다.
      </p>
    </article>
  );
}
