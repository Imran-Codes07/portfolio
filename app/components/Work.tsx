import PlacefyCase from "./PlacefyCase";
import UpdaterCase from "./UpdaterCase";
import SectionHead from "./SectionHead";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap scroll-mt-20 pb-28 md:pb-40">
      <SectionHead
        id="work-title"
        index="01"
        label="Selected work"
        title={
          <>
            Two products for a real client, <em>running today.</em>
          </>
        }
        intro="Both started as an idea from a non-technical founder in Slovakia. Here is what I built, what nearly broke, and how I kept it from breaking."
      />
      <div className="space-y-28 md:space-y-40">
        <PlacefyCase />
        <UpdaterCase />
      </div>
    </section>
  );
}
