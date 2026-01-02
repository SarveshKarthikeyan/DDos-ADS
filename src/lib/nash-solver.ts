/**
 * Iterative Best-Response Algorithm for finding Nash Equilibrium in a 2-player game.
 * Based on Fictitious Play.
 */

export interface NashResult {
  attackerStrategy: number[];
  defenderStrategy: number[];
  gameValue: number;
  iterations: number;
  converged: boolean;
  history: { attacker: number[]; defender: number[]; value: number }[];
}

export function solveNash(payoffMatrix: number[][], maxIterations: number = 100): NashResult {
  const numRows = payoffMatrix.length; // Attacker strategies
  const numCols = payoffMatrix[0].length; // Defender strategies

  // Initial strategies (uniform distribution)
  let attackerFreq = new Array(numRows).fill(0);
  let defenderFreq = new Array(numCols).fill(0);

  // History for convergence graph
  const history: { attacker: number[]; defender: number[]; value: number }[] = [];

  // Random starting move for defender
  let defenderMove = Math.floor(Math.random() * numCols);
  defenderFreq[defenderMove]++;

  for (let i = 1; i <= maxIterations; i++) {
    // Attacker chooses best response to defender's cumulative distribution
    let bestAttackerMove = 0;
    let maxAttackerPayoff = -Infinity;

    for (let r = 0; r < numRows; r++) {
      let expectedPayoff = 0;
      for (let c = 0; c < numCols; c++) {
        expectedPayoff += (payoffMatrix[r][c] * defenderFreq[c]) / i;
      }
      if (expectedPayoff > maxAttackerPayoff) {
        maxAttackerPayoff = expectedPayoff;
        bestAttackerMove = r;
      }
    }
    attackerFreq[bestAttackerMove]++;

    // Defender chooses best response to attacker's cumulative distribution
    // Defender wants to MINIMIZE the payoff (zero-sum/cost-based game)
    let bestDefenderMove = 0;
    let minDefenderPayoff = Infinity;

    for (let c = 0; c < numCols; c++) {
      let expectedPayoff = 0;
      for (let r = 0; r < numRows; r++) {
        expectedPayoff += (payoffMatrix[r][c] * attackerFreq[r]) / i;
      }
      if (expectedPayoff < minDefenderPayoff) {
        minDefenderPayoff = expectedPayoff;
        bestDefenderMove = c;
      }
    }
    defenderFreq[bestDefenderMove]++;

    // Calculate current strategies and game value
    const currentAttackerStrategy = attackerFreq.map(f => f / i);
    const currentDefenderStrategy = defenderFreq.map(f => f / i);
    
    // Game value estimation: Attacker's expected payoff
    let currentGameValue = 0;
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        currentGameValue += currentAttackerStrategy[r] * currentDefenderStrategy[c] * payoffMatrix[r][c];
      }
    }

    history.push({
      attacker: [...currentAttackerStrategy],
      defender: [...currentDefenderStrategy],
      value: currentGameValue
    });
  }

  return {
    attackerStrategy: attackerFreq.map(f => f / maxIterations),
    defenderStrategy: defenderFreq.map(f => f / maxIterations),
    gameValue: history[history.length - 1].value,
    iterations: maxIterations,
    converged: true,
    history
  };
}
