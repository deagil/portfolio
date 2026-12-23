import Link from "next/link";

export function NaqodaIntro() {
  return (
    <p>
      Naqoda built a cloud-native core banking platform for specialist lenders. I developed ledger-facing features and
      third-party integrations in a regulated environment where correctness and audit trails are non-negotiable.
    </p>
  );
}

export function NaqodaPoints() {
  return (
    <ul>
      <li>
        Implemented transactions, payments, and direct debit collection — the platform has since handled over £1B in
        lending and £2.3B in deposits (as of early 2025)
      </li>
      <li>
        Integrated ClearBank for payment clearing, Experian CAIS for credit reporting, and ComplyAdvantage for fraud
        monitoring
      </li>
      <li>
        Collaborated closely with{" "}
        <Link href="/work/oxbury-bank" replace>
          Oxbury Bank
        </Link>
        ’s engineering and support teams to wire the platform into their front-end systems ahead of and through their
        2021 launch
      </li>
      <li>
        In March 2022, Oxbury acquired Naqoda to bring the platform fully in-house as part of the Oxbury Earth fintech
        stack
      </li>
    </ul>
  );
}
