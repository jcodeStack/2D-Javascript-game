class Sprite {
    constructor( {position, imageSrc, scale = 1, frameMax = 1} ){
        this.position = position;
        this.height = 150;
        this.width = 50;
        this.image = new Image()
        this.image.src = imageSrc
        this.scale = scale
        this.frameMax = frameMax
        this.frameCurrent = 0
        this.frameElasped = 0
        this.framehold = 5
    }
        draw() {
            c.drawImage(
                this.image,
                this.frameCurrent * [this.image.width / this.frameMax],
                0,
                this.image.width / this.frameMax,
                this.image.height,
                this.position.x,
                this.position.y,
                (this.image.width / this.frameMax) * this.scale, 
                this.image.height * this.scale)
        }
        update(){
            this.draw();
            this.frameElasped++
            if(this.frameElasped % this. framehold === 0){
            if(this.frameCurrent < this.frameMax - 1){
                this.frameCurrent++
            }else{
                this.frameCurrent = 0
            }
        }
    
        }
        
}

class Fighter extends Sprite {
    constructor( {position,velocity, color = 'red', offset, imageSrc, scale = 1, frameMax = 1} ){
        this.position = position;
        this.velocity = velocity;
        this.height = 150;
        this.width = 50;
        this.lastKey;
        this.attackBox = {
            position: {
                x: this.position.x,
                y: this.position.y
            },
            offset,
            width:100,
            height:50,
        }
        this.color = color
        this.isAttacking
        this.Health = 100
    }
     


        update(){
            this.draw();
            this.attackBox.position.x = this.position.x + this.attackBox.offset.x
            this.attackBox.position.y = this.position.y


            this.position.x += this.velocity.x;
            this.position.y += this.velocity.y;

            if(this.position.y + this.height + this.velocity.y >= canvas.height -96){
                this.velocity.y = 0;
            }else this.velocity.y += gravity;
        }
        attack() {
            this.isAttacking = true
            setTimeout(() => {
                this.isAttacking = false
            }, 100);
        }
}