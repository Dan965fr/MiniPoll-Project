import { useState } from "react";

export default function MiniPoll() {
  const [options, setOptions] = useState(["React", "Vue", "Svelte"]);
  const [votes, setVotes] = useState({ React: 0, Vue: 0, Svelte: 0 });
  const [showResults, setShowResults] = useState(false);
  const [newOption, setNewOption] = useState("");
  const [error, setError] = useState("");


  function handleVote(option:string){
    setVotes({...votes,[option]: votes[option] + 1});
  } 

  function toggleResults() {
    setShowResults(!showResults)
  }

  function handleAddOption() {
    if(!newOption) {
        setError("Please enter a name");
        return;
    }

    if(options.includes(newOption)) {
        setError("Option already exsits");
        return;
    }

    setOptions([...options, newOption]);
    setVotes({...votes, [newOption]: 0});
    setNewOption("");
    setError("");
  }
  
  function handleReset() {
    const resetVotes: {[key:string]: number} ={};
    options.forEach((opt) => (resetVotes[opt] = 0));
    setVotes(resetVotes);
  }

  function getLeader() {
    const maxVotes = Math.max(...Object.values(votes));
    if (maxVotes === 0) return "No votes yet.";
    const leaders = Object.keys(votes).filter((opt) => votes[opt] === maxVotes);
    return leaders.length > 1 ? "It's a tie!" : `Leader: ${leaders[0]}`;


  }


  return (
    <div className="body">
        <h2>Mini Poll</h2>

        {showResults && options.length > 0 && <p>{getLeader()}</p>}


        {options.length === 0?(
            <p>No options avilable</p>
        ): (
            <ul>
                {options.map((opt) =>(
                    <li key={opt}>
                        {opt}{" "}
                        <button onClick={() => handleVote(opt)}>Vote</button>
                        {showResults && <span> - {votes[opt]} votes </span>}
                    </li>
                ))}
            </ul>
        )}
        <button onClick={toggleResults}>Toggle Resulst</button>
        <button onClick={handleReset}>Reset Votes</button>

        <div className="new">
            <input type="text" value={newOption} onChange={(e) => setNewOption(e.target.value)} placeholder="new option" />

            <button onClick={handleAddOption}>Add Option</button>
            {error && <p className="error">{error}</p>}
        </div>
    </div>
  );
}

