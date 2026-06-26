# Create root vairables for consisency
# flex-grow : 1
/* Isse parent ke andar jitna bhi space bacha hoga wo pura ka pura space occupy krlo  */
# flex-shrink:0
jb hum display flex krte hain to jis parent container pr  display property lgate hain wo try krti hai jitne bhi uske chile container hain wo ek hi line mein ajaey... iske liye wo unkii breadth shrink kr deta hai... isiliye hum child contianer pr 'flex-shrink:0' lgate hain.

display:flex; 
flex-wrap: wrap;  /* Isse ye ensure hoga ki agar space kam hoga to block neeche shift ho jaaye  */
flex-shrink: 0;   /* Isse ye ensure hoga ki block ka size chota na ho  */ 
HUm .board ke andar 'display:grid' use krenge...

# grid-template-columns: repeat(auto-fill,30px); 
Isse hum apne board m 30 px ki width ke columns bna penge jitne bn paye..  Isse ek disadvantage tha ki last m kch space bach jaa rha tha... 
# grid-template-columns: repeat(auto-fill,minmax(30px, 1fr));
Ye jo bhi space bach jaa rha tha usko evenly spread kr deta hai. 

# board.clientWidth
Returns the width of the element (board) in pixels.

# block.textContent = `${row}-${col}`;  
This will help us to identify the block in which row and column it is present
# blocks[`${row}-${col}`] = block;  
// Storing the block in the blocks array with key as row-col and value as the block itself

# Snake 
Initially snake length will be 1.

# backdrop-filter: blur(4px);

# localStorage.setItem("highScore",highScore.toString());
localStorage mein hum string form me data rakh paenge 

highScore ki value jo localStorage m save hai usko read krne ke liye -> let highScore = localStorage.getItem("highScore") || 0 ;

# If i console time -> '00-00'
time.split("-") -> It will return an array on what you have split -> ['00','00']

let[min,sec] = time.split("-").map(Number);
