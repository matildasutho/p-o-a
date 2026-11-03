export const metadata = {
  title: "Information P-O-A",
  description:
    "We work closely with museums, galleries, arts organisations, publishers and independent creative practitioners.",
};

export default function Information() {
  return (
    <div className="information">
      <div>
        Email us <a href="mailto:hihi@p-o-a.xyz">hihi@p-o-a.xyz</a>
        <br />
        <br />
        P-O-A is a collaborative practice and design studio based in Naarm
        Melbourne. Founded by Ela Egidy, Tristan Main and Tana Mitchell, the
        studio brings together three distinct sensibilities through a shared
        commitment to typographic thinking, research driven methodologies and a
        belief in design as a form of cultural practice.
        <br />
        <br />
        We work closely with museums, galleries, arts organisations, publishers
        and independent creative practitioners. Our projects often sit at the
        intersection of visual identity, editorial design, exhibitions and
        digital form. Each project begins with sustained inquiry into context,
        concept and material, allowing the design to emerge from the specific
        conditions of the commission.
        <br />
        <br />
        Our approach is grounded in dialogue and long term relationships. We
        take care to understand the histories, practices and ambitions that
        shape a project and respond with work that is both conceptually rigorous
        and materially attentive. This includes detailed typographic systems,
        carefully constructed page architectures, and visual languages that hold
        clarity and create atmosphere.
        <br />
        <br />
        We understand design as an active contributor to culture. Our work
        explores how form, language and surface can shape meaning, support
        artistic practices and open up new ways of seeing.
        <br />
        <br />
        P-O-A values collaboration, critically and close attention to the world
        around us. Our practice continues to evolve through research, teaching
        and ongoing engagements with the cultural institutions we work
        alongside.
        <br />
        <br />
        P-O-A acknowledges the Wurundjeri Woi Wurrung people of the Kulin
        Nation, the Traditional Custodians of the land on which we work and
        create. We pay our respects to Elders past and present. Always was,
        always will be.
      </div>
      <p className="information__copyright">
        © Copyright {new Date().getFullYear()} P-O-A
      </p>
    </div>
  );
}
