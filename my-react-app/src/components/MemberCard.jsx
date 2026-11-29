// 改寫 src/components/MemberCard.jsx
// 直接在參數解構，並給 role 和 skills 預設值
function MemberCard({ name, role = '部員', grade, skills = [] }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>職位：{role}</p>
      <p>年級：大{grade}</p>
      <p>技能：{skills.join('、')}</p>
    </div>
  );
}

export default MemberCard;