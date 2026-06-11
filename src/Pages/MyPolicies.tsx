import { useEffect, useMemo, useState } from "react";
import { getPolicies } from "../services/policyService";
import { usePolicyStore } from "../store/usePolicyStore";
import styles from "./Styles";

const MyPolicies = () => {
  const { policies, setPolicies, loading, setLoading } = usePolicyStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPolicies = async () => {
      setLoading(true);
      const data = await getPolicies();
      setPolicies(data);
      setLoading(false);
    };

    fetchPolicies();
  }, [setPolicies, setLoading]);

  const filteredPolicies = useMemo(() => {
    let result = policies.filter((p) => p.status === "Active");

    if (search.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return [...result].sort(
      (a, b) =>
        new Date(a.policyStart).getTime() -
        new Date(b.policyStart).getTime()
    );
  }, [policies, search]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>My Policies</h1>
      <input
        placeholder="Search policy..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />
      <div style={styles.list}>
        {filteredPolicies.map((policy) => (
          <div key={policy.id} style={styles.card}>
      
            <div style={styles.left}>
              
              <h2 style={styles.policyNumber}>
                Policy #{policy.policyNumber}
              </h2>

              <p style={styles.text}>
                <span style={styles.label}>Destination:</span>{" "}
                {policy.destination}
              </p>

              <p style={styles.text}>
                <span style={styles.label}>Start Date:</span>{" "}
                {new Date(policy.policyStart).toDateString()}
              </p>

              <p style={styles.text}>
                <span style={styles.label}>Plan:</span> {policy.type}
              </p>

              <p style={styles.text}>
                <span style={styles.label}>Excess:</span> ${policy.excess}
              </p>

              <p style={styles.text}>
                <span style={styles.label}>Duration:</span>{" "}
                {policy.type === "Annual Multi-trip"
                  ? "Up to 60 days per trip"
                  : "Single trip only"}
              </p>

              <div style={styles.links}>
                <a href="#">View PDS</a> |{" "}
                <a href="#">Certificate of Insurance</a>
              </div>
            </div>

            <div style={styles.right}>
              <button style={styles.primaryBtn}>Make a claim</button>
              <button style={styles.secondaryBtn}>
                Manage my policy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPolicies;


