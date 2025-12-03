import Image from "next/image";

const steps = [
  {
    id: "01",
    title: "Log in to SAP Fiori Launchpad Designer",
    description:
      "Open your SAP Fiori Launchpad Designer using the admin URL (for example, https://<host>:<port>/sap/bc/ui5_ui5/sap/arsrvc_upb_admn). Ensure that your user has the /UI2/FLP_CONF_ADMIN or equivalent role that grants catalog administration privileges.",
    screenshot: "/screenshots/step-1.svg",
    details: [
      "Navigate to the Catalogs tab to see existing catalogs.",
      "Use Transport Requests if prompted so the changes can be moved to QA/Production.",
      "Know whether you maintain content in a central or local mode; most customers work in the back-end (ABAP) client.",
    ],
  },
  {
    id: "02",
    title: "Create a technical catalog (if one does not exist)",
    description:
      "Technical catalogs collect tiles and target mappings that can be reused across business roles. Click the plus icon, choose +Catalog, and provide a unique ID and title.",
    screenshot: "/screenshots/step-2.svg",
    details: [
      "Use a naming convention such as ZTC_MM_TRANSACTIONS to keep custom content organized.",
      "Set the catalog type to Standard.",
      "Save the catalog and confirm that it appears in the list.",
    ],
  },
  {
    id: "03",
    title: "Create the tile (static or dynamic)",
    description:
      "Inside your catalog, create a new tile. SAP delivers multiple tile types; choose Static App Launcher for classic transaction launching.",
    screenshot: "/screenshots/step-3.svg",
    details: [
      "Click +Tile, select Static App Launcher, and enter a title, subtitle, and information text that business users will understand.",
      "Optional: Add an icon by selecting one from the list (for example, sap-icon://world).",
      "Keep the visualization target for now; you will link it via target mapping in the next step.",
    ],
  },
  {
    id: "04",
    title: "Define target mapping that points to the transaction code",
    description:
      "Target mapping connects the tile to the underlying SAP GUI transaction or UI5 app. For GUI transactions, you will launch the GUI for HTML (WebGUI) service.",
    screenshot: "/screenshots/step-4.svg",
    details: [
      "Within the same catalog, switch to the Target Mapping tab and click +Target Mapping.",
      "Set Semantic Object to a meaningful name (e.g., Z_MM_ANALYTICS) and Action to display.",
      "Under the Parameters section, add sap-ui-tech-hint=GUI and Transaction=ME23N (or your desired tcode).",
      "Set Application Type to SAP GUI, then choose GUI Transaction and provide the transaction code again in the Transaction field.",
      "Ensure the URL points to the SAP WebGUI service (/sap/bc/gui/sap/its/webgui).",
    ],
  },
  {
    id: "05",
    title: "Link the tile to its target mapping",
    description:
      "Back on the Tiles tab, edit your tile and assign the Semantic Object and Action values that match the target mapping. This binds the visualization to the navigation target.",
    screenshot: "/screenshots/step-5.svg",
    details: [
      "Select the tile, open the Navigation section, and enter the same Semantic Object and Action used in Step 4.",
      "If you wish to pass default parameter values, define them under Intent Navigation Parameters.",
      "Save the tile and verify the navigation indicator shows one target mapping linked.",
    ],
  },
  {
    id: "06",
    title: "Create a business catalog and group (content exposure)",
    description:
      "Business catalogs expose tiles to end users. Groups control row/column layout on the Launchpad. Depending on your SAP S/4HANA release, spaces and pages may replace groups; the process is similar.",
    screenshot: "/screenshots/step-6.svg",
    details: [
      "Create or edit a Business Catalog (e.g., ZBC_MM_SPECIALIST) and reference your technical catalog via the Reference option. This avoids duplication.",
      "Create a Group (or Page Section) and add your tile by selecting it from the catalog content.",
      "Sequence the tile within the group to match UX expectations.",
    ],
  },
  {
    id: "07",
    title: "Maintain PFCG role and assign to user",
    description:
      "Use transaction PFCG to create or update a security role that includes the business catalog and group, so users receive the tile.",
    screenshot: "/screenshots/step-7.svg",
    details: [
      "Open PFCG in the SAP GUI, enter the role name (e.g., Z_MM_SPECIALIST_FL), and click Change.",
      "On the Menu tab, use Insert Node > SAP Fiori Tile Catalog to add your Business Catalog, and Insert Node > SAP Fiori Tile Group to add the Group.",
      "Generate the authorization profile, adjust authorization objects as needed, and save.",
      "Assign the role to test users on the User tab, then perform user comparison.",
    ],
  },
  {
    id: "08",
    title: "Transport and test the tile",
    description:
      "Record changes in a transport request if working in a multi-system landscape. Test end-to-end in the Launchpad.",
    screenshot: "/screenshots/step-8.svg",
    details: [
      "Release transports from the source client so they can be imported into QA/Production.",
      "Log on as the end user and verify that the tile appears in the assigned group or space.",
      "Launch the tile to confirm that the WebGUI transaction opens and respects default parameters.",
      "If navigation fails, use the Launchpad Support tool (Ctrl+Alt+Shift+P) to inspect the intent and fix any mismatched Semantic Object or Action values.",
    ],
  },
];

export default function Home() {
  return (
    <div className="bg-slate-900">
      <main className="min-h-screen bg-slate-900 px-6 py-12 text-slate-100 lg:px-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-16">
          <header className="flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
              SAP HANA / SAP Fiori Launchpad
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Create a Tile and Assign It to a Transaction Code
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              This guided walkthrough shows how to expose a classic SAP GUI
              transaction as a tile in the SAP Fiori Launchpad. You will create
              the catalog entry, map the navigation target, arrange the tile in
              a group, and deliver it to business users through PFCG roles.
            </p>
            <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
              <div className="rounded-2xl border border-sky-500/30 bg-slate-800/60 p-4">
                <h2 className="text-xs uppercase tracking-[0.2em] text-sky-300">
                  Prerequisites
                </h2>
                <ul className="mt-3 space-y-1">
                  <li>Access to SAP Fiori Launchpad Designer</li>
                  <li>Authorization for catalog + group maintenance</li>
                  <li>Transport request for changes (if applicable)</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-sky-500/30 bg-slate-800/60 p-4">
                <h2 className="text-xs uppercase tracking-[0.2em] text-sky-300">
                  Objective
                </h2>
                <p className="mt-3">
                  Publish a tile that launches a classic SAP GUI tcode from the
                  SAP Fiori Launchpad using intent-based navigation.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-500/30 bg-slate-800/60 p-4">
                <h2 className="text-xs uppercase tracking-[0.2em] text-sky-300">
                  Outcome
                </h2>
                <p className="mt-3">
                  Business users see the tile, click it, and the transaction
                  opens in WebGUI with the expected authorizations.
                </p>
              </div>
            </div>
          </header>

          <section className="flex flex-col gap-10">
            {steps.map((step) => (
              <article
                key={step.id}
                className="rounded-3xl border border-white/5 bg-slate-800/40 backdrop-blur px-6 py-10 shadow-2xl ring-1 ring-slate-900/40 sm:px-10 lg:flex lg:items-start lg:gap-10"
              >
                <div className="flex flex-col gap-4 lg:w-1/2">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                    Step {step.id}
                  </span>
                  <h2 className="text-2xl font-semibold text-white">
                    {step.title}
                  </h2>
                  <p className="text-base leading-7 text-slate-200">
                    {step.description}
                  </p>
                  <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-300">
                    {step.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
                <figure className="mt-6 flex w-full flex-col items-center gap-3 lg:mt-0 lg:w-1/2">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80">
                    <Image
                      src={step.screenshot}
                      alt={`Screenshot for ${step.title}`}
                      fill
                      className="object-cover object-center"
                      sizes="(min-width: 1024px) 400px, 100vw"
                      priority={step.id === "01"}
                    />
                  </div>
                  <figcaption className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Reference view • For training use only
                  </figcaption>
                </figure>
              </article>
            ))}
          </section>

          <section className="rounded-3xl border border-sky-500/30 bg-slate-800/60 p-8 shadow-2xl ring-1 ring-slate-900/40">
            <h2 className="text-xl font-semibold text-white">
              Troubleshooting Checklist
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <span className="font-semibold text-sky-300">
                  Tile missing:
                </span>{" "}
                Ensure the business catalog is assigned to the user via a PFCG
                role and that the content is activated in the correct client.
              </li>
              <li>
                <span className="font-semibold text-sky-300">
                  Navigation error:
                </span>{" "}
                Open the Launchpad Support tool (Ctrl+Alt+Shift+P) to inspect
                the intent. Semantic Object and Action must match between tile
                and target mapping.
              </li>
              <li>
                <span className="font-semibold text-sky-300">
                  Authorization issue:
                </span>{" "}
                Regenerate the PFCG role and verify S_TCODE/S_SERVICE objects
                include the transaction and WebGUI service.
              </li>
              <li>
                <span className="font-semibold text-sky-300">
                  Transport not capturing content:
                </span>{" "}
                In Launchpad Designer, click the Transport button and assign a
                transport request before saving.
              </li>
            </ul>
          </section>

          <footer className="border-t border-white/5 pt-8 text-sm text-slate-400">
            <p>
              © {new Date().getFullYear()} SAP HANA Enablement Lab. Reuse
              permitted for internal enablement and classroom training.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
