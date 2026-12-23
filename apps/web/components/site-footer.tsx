export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-280 flex-wrap justify-between gap-x-8 gap-y-2 px-6 pt-8 pb-10 text-[0.9375rem] text-muted-foreground">
      <span>Dylan Gilchrist</span>
      <span>
        Built with{" "}
        <a href="https://github.com/deagil/defect" className="text-foreground underline underline-offset-3">
          defect
        </a>
      </span>
    </footer>
  );
}
