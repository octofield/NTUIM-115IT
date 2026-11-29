// 從 components/ 匯入 W10 寫好的成員卡片
import MemberCard from '../components/MemberCard';

// 成員資料：從 W10 的 App.jsx 搬過來
const members = [
  { id: 1, name: 'LCK', role: '部長', grade: 3, skills: ['React', 'Node.js'] },
  { id: 2, name: 'CCC', role: '部員', grade: 1, skills: ['Git'] },
  { id: 3, name: 'LCM', role: '部員', grade: 2, skills: ['JavaScript', 'CSS'] },
];

function Members() {
  return (
    <div>
      <h1>成員介紹</h1>
      <p>共 {members.length} 位成員</p>
      {members.map((member) => (
        // 跟 W10 一樣，用展開運算子把物件屬性一次傳進去
        <MemberCard key={member.id} {...member} />
      ))}
    </div>
  );
}

export default Members;
