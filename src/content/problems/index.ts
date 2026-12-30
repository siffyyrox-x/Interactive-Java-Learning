import type { Problem, TopicId } from '../model';
import { flowchartProblems } from './mid-flowcharts';
import { digitProblems } from './mid-digits';
import { tracingProblems } from './mid-tracing';
import { stringProblems, arrayProblems, arrayBuildProblems, sortingProblems, methodProblems, recursionProblems } from './final';
import { conditionProblems, loopProblems, nestedLoopProblems, operatorProblems } from './mid-scenarios';
import {
  extraStringProblems, extraArrayProblems, extraArrayBuildProblems, extraSortingProblems, extraMethodProblems, extraTraceProblems,
  extraDigitProblems, extraLoopProblems, extraNestedLoopProblems, extraFlowchartProblems, extraTracingProblems,
} from './extra';

const traces = (t: TopicId) => extraTraceProblems.filter(p => p.topic === t);

export const PROBLEMS: Problem[] = [
  ...flowchartProblems,
  ...extraFlowchartProblems,
  ...digitProblems,
  ...extraDigitProblems,
  ...tracingProblems,
  ...extraTracingProblems,
  ...conditionProblems,
  ...loopProblems,
  ...extraLoopProblems,
  ...nestedLoopProblems,
  ...extraNestedLoopProblems,
  ...operatorProblems,
  ...stringProblems,
  ...extraStringProblems,
  ...traces('strings'),
  ...arrayProblems,
  ...extraArrayProblems,
  ...traces('arrays'),
  ...arrayBuildProblems,
  ...extraArrayBuildProblems,
  ...sortingProblems,
  ...extraSortingProblems,
  ...methodProblems,
  ...extraMethodProblems,
  ...traces('methods'),
  ...recursionProblems,
  ...traces('recursion'),
];

export const problemById = (id: string) => PROBLEMS.find(p => p.id === id);
export const problemsForTopic = (t: TopicId) => PROBLEMS.filter(p => p.topic === t);
