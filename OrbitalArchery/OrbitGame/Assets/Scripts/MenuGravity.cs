using System.Collections;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using UnityEngine;

public class MenuGravity : MonoBehaviour
{
    Rigidbody rb;
    PullingBodyScript attractor;

    public float velocityMultiplier = 6f;
    public bool aimingMode = false;
    public bool launched = false;

    

    

    void Awake()
    {
        rb = GetComponent<Rigidbody>();
       

        attractor = FindObjectOfType<PullingBodyScript>();
        

    
    }

   


    void Start()
    {
        rb.velocity = Vector3.right * velocityMultiplier;
        rb.velocity = new Vector3(rb.velocity.x, 0f, rb.velocity.z); // enforce planar motion

        launched = true;
        
    }

    void FixedUpdate()
    {
        if (!launched) return;

        attractor.Attract(rb);

        
    }
}
