
export default function CrashComponent() {
  throw new Error('Something went wrong in CrashComponent!');

  return (
    <h2>This component is working!</h2>
  );
}
