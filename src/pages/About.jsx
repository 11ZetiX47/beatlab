const team = [['Дубовський Кирило Богданович', '11ZetiX47'], ['Кірєєв Максим Олексійович', 'D1ff1337']]
export default function About() {
  return (
    <>
      <h1>KD prod.</h1>
      <p>Команда проєкту BeatLab.</p>
      <ul>{team.map(([name, git]) => <li key={git}><span>{name}</span><a href={`https://github.com/${git}`}>{git}</a></li>)}</ul>
    </>
  )
}
