import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <div className="lost-win" role="alertdialog" aria-labelledby="lost-title">
        <div className="bar">
          <span className="lights-static" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="title">Finder</span>
        </div>
        <div className="lost-body">
          <h1 id="lost-title">This file isn&apos;t here</h1>
          <p>The page you asked for was moved or never existed. Everything lives on the desktop.</p>
          <Link href="/" className="btn btn-hot">
            Back to the desktop
          </Link>
        </div>
      </div>
    </main>
  );
}
