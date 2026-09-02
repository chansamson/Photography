import { createLazyFileRoute } from "@tanstack/react-router";
import { countries } from "../data/countriesData";

export const Route = createLazyFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <div className="mt-10 w-7xl m-auto columns-sm gap-4">
        {countries.map((country) => (
          <div key={country.id} className="columns-sm gap-4">
            {country.imageUrl?.map((url) => (
              <img
                key={url}
                src={url}
                className="aspect-auto rounded-xl mb-4"
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
