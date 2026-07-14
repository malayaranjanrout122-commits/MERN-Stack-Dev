what is prompt Engineering:-

-> prompt engineering is the practice of designing and refining the instruction (called prompt) given to an AI model to get better ,more accurate And useful output.

what is LLM:-
-> LLM stands for large language model.

it is an ai model trained on massive amount of text data to -
1.understand language
2.predict the next word in a sentence
3.generate meaningful response

ex google keyword

Role of LLM in prompt Engineering:-
->prompt engineering - how to talk

LLM - who you are talking to

LLM's helps us to:-

1.read our propmt 
2.interpret our intent
3.generate a good response based on our prompt

MODULE 1->introduction to LLM and prompting basics

descriminative AI:-

-> it is a AI technique that helps us to classify the data.

ex- 1.Email is spam and not spam
    2.face ID(face recognition)
    3.Netflix recomendation etc...

Generate AI:-

-> in generative AI ,it not only classify the data but generate the new or some data through AI.
ex-
1.chatgpt
2.gemini
3.Midjourney(image generation)
4.Github copilot(code generation)

Evaluation of -> RNN,LSTM and transformer

1.RNN(Recuurent Neural Network)

-> an RNN is a type of neural network designed to process sequencial data like..
    1.text
    2.speech
    3.time series etc..

-> it processes the data step by step.

-> it remember previous information using hidden state in RNN.

-> previous info - RNN -new info.

ex-sentence ->"i love AI"
RNN reads it- "I" -then "love"- then "AI"
(like keeping memory of previous word)

the disadvantages are -

1.it can't remember a long sentence bcz of short memory.

2.struggle with reading long sentence.

LSTM:-

-> IT Stands for long short-term memory.

-> it is an improved version of RNN.

How LSTM works-

-> LSTM uses some gates to control information.

   1.forget gate (removes useless data)
   2.input gate (adds new data/info)
   3.output gate(decides whats the output)

-> basically it acts like a "smart memory system".

advantages-

-> it solves RNN's memory problem.

-> works well for 
    # language translation
    # speech recognition
    # time-series prediction

transformer->

-> transformer is a modern AI architecture that power LLM's(like chatgpt).

How it works:-

-> uses self-attention mechanism.
  (it allows to understand context,relation between words in a sequence)

-> looks at all words at once ,not step by step.

ex-"the animal didn't cross the road bcz it was tired".

-> in this example,the transformer understand "it" refers to animal using attention mechanism.

advantages ->

1.handle long context very well.
2.faster(processing is very fast).
3.give more accurate o/p than RNN/LSTM.

FEATURE           RNN           LSTM        TRANSFORMER

data processing   sequential    sequential   parallel
memory             short         long        very long
speed              slow          slow        fast
performance        basic         better      best

Prompt Engineering:-

-> by the help of transformer we can do the prompt enginnering in a better way.

1.long context:transformer helps to memorise the long context given in prompt. (it works on parallel data processing)

2.contextual understanding:-
if you can put same word in different form then transformer also understand that word properly.
ex. bank(river bank,finacial bank)

- AI do not read our words,it read tokens.
- we can't take 1 token as a 1 word,although "(unbelievable)"word can segrigate to different token.

ex-
words: "playing"= play + ing

words: "transformation"= trans + form + ation

- AI didn't understand word directly so we can segrigate different token to form prefix(re-,un-) and (-ing,-ation,-ed) so that AI can recreate some words by recognize it properly.

TOKENS:-

AI TOOls:                   approx token  limit

chatgpt                     ~128,000 to ~256,000 token(depending on version)

gemini                      ~1,000,000 to 



context window of differnt LLMS:-
1.chatGpt -> excelent for long discussion ,essays,emails,summarization within it's ~128k -
~256k tokens.

2.Gemini-processing multiple books,large size docs at once,large codebase analysis in one snapshot, complex project tasks across long charts etc...

3.claude-> it ideal for large document reasoning/scanning with more safely.

4.perplexity AI-> uses in various backend model.

Structure prompting->

1.Role(person role)
2.context
3.Task(what action we perform)
4.constraints (negative constraints)
5.output

we can take some scenario for prompting ->

use case -1:wrtting and content creation

simple prompt-> write a cold email for google internship.

engineering prompt is like->
"act as a career coach.write a personalized cold email to a recuiter at google for a data science iternship.mention my proficiency in python and sql.
keep the tone profesional but eager and limit it 150 words".

use  case 2:coding and technical task

simple prompt->
fix this code (some code)

e.prompt-> 
"act as a senior python developer .review the following code for a log-in logics,identify potential security vulnarabilities and logical errors.
provide the corrected code with comments explaning each fix".

MODULE 2:- core prompting technique->

1.zero shot prompting:"direct order"

-> in this prompting we didn't give any example to AI but we provide small instruction and we think that by the help of pre-trained knowledge,AI will provide the answers.

-> classify the sentiment of this review: "the battery life of the laptop is amazing but the screen is a little bit dull".

output-mixed/neutral

2.few shot prompting:the "pattern maker "

-> we have face some problem on zero shot prompting bcz it failed but in few shot prompting ,we have to give some examples to understand the  pattern of our prompt then it gives a good response.

ex- give the customer feedback in json format.
input/prompt->
ex 1:i love pizza!->{sentiment:"positive","label":1}
 
ex 2:the delivery was late->{semntiment:"negative","label":0}
ex 3:the food was okay->{s:"neutral","label":0.5}

3.chain of thought(COT):"logical thinker"

-this is the most imp.technique to solve complex problem.if we can put anything in AI, and we give prompt"think step by step" but AI will look in full sentence and create logic then give the output.so its create a little "hallucination" /confution.

use case->
prompt->"a farmer has 15 sheep.all but 8 die.how much are left?lets think step-by-step"

4.instruction prompting:framework

-> in this prompting we can put step by step instruction so that iy will give the required output.

persona(role):"act as a senior python dev".
-constraints(limit)""donot use external libraries,keep code under 20 lines".
-specific instruction


use case ->" act as polite HR manager.write a rejection email for a candidate who declared the interview but we cannot hire due to budgets cuts.mention that we will keep their cv for future.constraints -> 

MODULE 3:-Advance prompting framework:-

1.reAct framework(reason+Action)

-> ReaAct means reason+Acting.

-> before some times AI only think or AI give the result but now in ReAct framework AI will work on the basis of loop. it will think first then give the result then think again whether it is right or wrong then again give the result.

-> use case- Researching a market trend using AI with browsing capabilities(like chatgpt with search or perplexity).

prompt-"solve the following task using a thought -action-observation loop.task: 




2.Three Of Thoughts(TOT):-

-> TOT is more efficient than "COT" ,we can say TOT is a big brother of COT.

->in "COT" AI can think for only one line but  in "TOT " it can segrigate one line into different branches/nodes like as a tree then think it separately.

->use case- in TOT the strategies are suppose will take A,B,C in these 3 branches of a line suppose we find B will work  better than C/A then cancel C/A only take B as the result.

prompt- "imagine three different experts are brainstroming a solution to this problem: how can a small local bakery increases its sales by 50% in 3 months with a budget of only $500."
