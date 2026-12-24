export default function Person({ name }) {
  return <img className={`person ${name}`} src={`/people/${name}.png`} alt="" aria-hidden="true" />;
}
