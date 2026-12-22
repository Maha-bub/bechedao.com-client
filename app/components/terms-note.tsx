import Link from "next/link"

/** Terms footnote shown in the side column beside the auth cards. */
export function TermsNote() {
  return (
    <div className="max-w-xs space-y-2 text-sm">
      <p className="font-semibold text-orange-500">*Terms &amp; condition.</p>
      <p className="text-muted-foreground">
        Your privacy and security are important to us. For more information on
        how we use your data read our{" "}
        <Link
          href="/privacy"
          className="font-medium text-orange-500 hover:underline"
        >
          privacy policy
        </Link>
      </p>
    </div>
  )
}
